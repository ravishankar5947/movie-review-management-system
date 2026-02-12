import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Post,
  Req,
  UseGuards,
} from "@nestjs/common";
import { AuthService } from "./auth.service";
import { AuthGuard } from "@nestjs/passport";
import {
  AuthResponseDto,
  LogoutResponseDto,
  UserInfoResponseDto,
} from "./dto/auth-response.dto";
import { RegisterRequestDto } from "./dto/register.request.dto";
import { LoginRequestDto } from "./dto/login-request.dto";
import { JwtAuthGuard } from "./guards/jwt-auth.guard";
import type { AuthenticatedRequest } from "src/common/interface/authenticated-request.interface";
import { ResponseMessages } from "src/common/constants";

@Controller("api/auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Get("google")
  @UseGuards(AuthGuard("google"))
  googleLogin(): { message: string } {
    return { message:  ResponseMessages.GOOGLE_MESSAGE};
  }

  @Get("google/callback")
  @UseGuards(AuthGuard("google"))
  async googleCallback(@Req() req): Promise<AuthResponseDto> {
    return await this.authService.validateOrCreateGoogleUser(req.user);
  }

  @Post("register")
  async register(
    @Body() registerDto: RegisterRequestDto,
  ): Promise<AuthResponseDto> {
    return await this.authService.register(registerDto);
  }

  @Post("login")
  async login(@Body() loginDto: LoginRequestDto): Promise<AuthResponseDto> {
    return await this.authService.login(loginDto);
  }

  @UseGuards(JwtAuthGuard)
  @Get("user-info")
  async getUserInfo(
    @Req() req: AuthenticatedRequest,
  ): Promise<UserInfoResponseDto> {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer")) {
      throw new BadRequestException(ResponseMessages.TOKEN_INVALID);
    }

    const token = authHeader.replace("Bearer", "").trim();
    return this.authService.getUserInfo(token);
  }

  @UseGuards(JwtAuthGuard)
  @Delete("logout")
  async logout(@Req() req: AuthenticatedRequest): Promise<LogoutResponseDto> {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new BadRequestException(ResponseMessages.TOKEN_INVALID);
    }

    const token = authHeader.replace("Bearer ", "").trim();
    return await this.authService.logout(token);
  }
}
