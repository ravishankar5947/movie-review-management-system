import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { ResponseMessages } from "src/common/constants";
import { PrismaService } from "src/prisma/prisma.service";
import { JwtPayload } from "../types/jwt-payload.type";

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private jwtService: JwtService,
    private prisma: PrismaService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const authHeader: string | undefined = request.headers.authorization;

    if (!authHeader)
      throw new UnauthorizedException(ResponseMessages.AUTH_HEADER_MISSING);

    const token = authHeader.startsWith("Bearer ")
      ? authHeader.slice(7).trim()
      : authHeader.trim();

    if (!token) {
      throw new UnauthorizedException(ResponseMessages.TOKEN_MISSING);
    }

    try {
      const decoded: JwtPayload = this.jwtService.verify<JwtPayload>(token);

      const session = await this.prisma.userLogin.findUnique({
        where: { token },
        include: { user: true },
      });

      if (!session || session.status !== "active") {
        throw new UnauthorizedException(ResponseMessages.TOKEN_EXPIRED);
      }

      request.user = {
        userId: session.user.id,
        email: session.user.email,
        role: session.user.role,
        status: session.user.status,
      };

      return true;
    } catch {
      throw new UnauthorizedException(ResponseMessages.TOKEN_INVALID);
    }
  }
}
