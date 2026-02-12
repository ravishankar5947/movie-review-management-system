import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
  UnauthorizedException,
} from "@nestjs/common";
import { PrismaService } from "src/prisma/prisma.service";
import {
  AuthResponseDto,
  LogoutResponseDto,
  UserInfoResponseDto,
} from "./dto/auth-response.dto";
import { AUTH_CONSTANTS, ResponseMessages } from "src/common/constants";
import { JwtPayload } from "./types/jwt-payload.type";
import { JwtService, JwtSignOptions } from "@nestjs/jwt";
import { ConfigService } from "@nestjs/config";
import { LoginStatus, Role } from "@prisma/client";
import { RegisterRequestDto } from "./dto/register.request.dto";
import * as bcrypt from "bcrypt";
import { LoginRequestDto } from "./dto/login-request.dto";
@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async validateOrCreateGoogleUser(userData: {
    username: string;
    email: string;
  }): Promise<AuthResponseDto> {
    const { username, email } = userData;

    let user = await this.prisma.user.findUnique({ where: { email } });

    if (!user) {
      const adminExists = await this.prisma.user.findFirst({
        where: { role: "admin" },
      });

      user = await this.prisma.user.create({
        data: {
          username,
          email,
          role: adminExists ? "user" : "admin",
          status: "active",
        },
      });
    }

    const token: string = await this.generateToken(
      user.id,
      user.email,
      user.role,
    );
    await this.saveUserSession(user.id, token);

    return {
      message: ResponseMessages.LOGIN_SUCCESS(user.role),
      access_token: token,
      role: user.role,
    };
  }

  async register(registerDto: RegisterRequestDto): Promise<AuthResponseDto> {
    const { username, email, password } = registerDto;

    const existingUser = await this.prisma.user.findUnique({
      where: { email },
    });
    if (existingUser)
      throw new BadRequestException(ResponseMessages.USER_EXISTS);

    const adminExists = await this.prisma.user.findFirst({
      where: { role: "admin" },
    });

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await this.prisma.user.create({
      data: {
        username,
        email,
        password: hashedPassword,
        role: adminExists ? "user" : "admin",
        status: "active",
      },
    });

    const token: string = await this.generateToken(
      user.id,
      user.email,
      user.role,
    );
    await this.saveUserSession(user.id, token);

    return {
      message: ResponseMessages.LOGIN_SUCCESS(user.role),
      access_token: token,
      role: user.role,
    };
  }

  async login(loginDto: LoginRequestDto): Promise<AuthResponseDto> {
    const { email, password } = loginDto;

    const user = await this.prisma.user.findUnique({ where: { email } });

    if (!user) throw new UnauthorizedException(ResponseMessages.USER_NOT_FOUND);

    if (user.status === "suspended")
      throw new UnauthorizedException(ResponseMessages.ACCOUNT_SUSPENDED);

    if (!user.password) {
      throw new UnauthorizedException(
        "This account was created via social login. Please sign in with Google.",
      );
    }
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch)
      throw new UnauthorizedException(ResponseMessages.INVALID_PASSWORD);

    const token: string = await this.generateToken(
      user.id,
      user.email,
      user.role,
    );

    await this.saveUserSession(user.id, token);

    return {
      message: ResponseMessages.LOGIN_SUCCESS(user.role),
      access_token: token,
      role: user.role,
    };
  }

  async getUserInfo(token: string): Promise<UserInfoResponseDto> {
    if (!token) throw new UnauthorizedException(ResponseMessages.TOKEN_MISSING);

    const login = await this.prisma.userLogin.findUnique({
      where: { token },
      include: { user: true },
    });

    if (!login || login.status !== "active") {
      throw new UnauthorizedException(ResponseMessages.TOKEN_EXPIRED);
    }

    return {
      id: login.user.id,
      username: login.user.username,
      email: login.user.email,
      role: login.user.role,
      status: login.user.status,
    };
  }

  async logout(token: string): Promise<LogoutResponseDto> {
    const session = await this.prisma.userLogin.findFirst({
      where: { token, status: LoginStatus.active },
    });

    if (!session) {
      throw new NotFoundException(ResponseMessages.LOGIN_SESSION_NOT_FOUND);
    }

    await this.prisma.userLogin.update({
      where: { id: session.id },
      data: { status: LoginStatus.suspended },
    });

    return {
      message: ResponseMessages.LOGOUT_SUCCESS,
    };
  }

  private async generateToken(
    userId: number,
    email: string,
    role: Role,
  ): Promise<string> {
    const payload: JwtPayload = { userId, email, role };
    const secret = this.configService.get<string>("JWT_SECRET");
    if (!secret) {
      throw new InternalServerErrorException(ResponseMessages.JWT_ERROR);
    }

    const expiresInFromEnv = this.configService.get("JWT_EXPIRES_IN");
    const expiresIn: JwtSignOptions["expiresIn"] =
      expiresInFromEnv ?? AUTH_CONSTANTS.TOKEN_EXPIRY;
    return this.jwt.sign<JwtPayload>(payload, {
      secret,
      expiresIn,
    });
  }

  private async saveUserSession(userId: number, token: string): Promise<void> {
    await this.prisma.userLogin.create({
      data: {
        userId,
        token,
        status: "active",
        expirationDate: new Date(Date.now() + AUTH_CONSTANTS.SESSION_EXPIRY_MS),
      },
    });
  }
}
