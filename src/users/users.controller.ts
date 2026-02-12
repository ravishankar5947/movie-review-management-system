import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Query,
  Put,
  Delete,
  ParseIntPipe,
  UseGuards,
  Req,
  ForbiddenException,
  NotFoundException,
} from "@nestjs/common";
import { UsersService } from "./users.service";
import { CreateUserDto } from "./dto/create-user.dto";
import { QueryUsersDto } from "./dto/query-users.dto";
import { UpdateUserDto } from "./dto/update-user.dto";
import { JwtAuthGuard } from "src/auth/guards/jwt-auth.guard";
import { RolesGuard } from "src/auth/guards/roles.guard";
import { Roles } from "src/auth/decorators/roles.decorator";
import { UserResponseDto } from "./dto/user-response.dto";
import { PaginatedUsersResponseDto } from "./dto/paginated-users-response.dto";
import { ResponseMessages } from "src/common/constants";
import { Role } from "@prisma/client";
import { MessageResponseDto } from "./dto/message-response..dto";
import type { AuthenticatedRequest } from "src/common/interface/authenticated-request.interface";

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller("users")
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @Roles(Role.admin)
  create(@Body() dto: CreateUserDto): Promise<UserResponseDto> {
    return this.usersService.createUser(dto);
  }

  @Get("all")
  @Roles(Role.admin)
  async getAll(
    @Query() query: QueryUsersDto,
  ): Promise<PaginatedUsersResponseDto> {
    return this.usersService.getAllUsers(query);
  }

  @Get(":id")
  async getOne(
    @Param("id", ParseIntPipe) id: number,
    @Req() req: AuthenticatedRequest,
  ): Promise<UserResponseDto> {
    const user = await this.usersService.getUserById(id);
    console.log(req.user);
    if (!user) throw new NotFoundException(ResponseMessages.NOT_FOUND);

    if (req.user.role !== "admin" && req.user.userId !== id) {
      throw new ForbiddenException(ResponseMessages.ACCESS_DENIED);
    }

    return user;
  }

  @Put(":id")
  @Roles(Role.admin)
  async update(
    @Param("id", ParseIntPipe) id: number,
    @Body() dto: UpdateUserDto,
    @Req() req: AuthenticatedRequest,
  ): Promise<UserResponseDto> {
    return this.usersService.updateUser(id, dto, req.user.userId);
  }

  @Delete(":id")
  @Roles(Role.admin)
  async suspend(
    @Param("id", ParseIntPipe) id: number,
  ): Promise<MessageResponseDto> {
    return this.usersService.suspendUser(id);
  }
}
