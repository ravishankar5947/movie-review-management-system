import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { Prisma } from "@prisma/client";
import { QueryUsersDto } from "./dto/query-users.dto";
import * as bcrypt from "bcrypt";
import { CreateUserDto } from "./dto/create-user.dto";
import { UserResponseDto } from "./dto/user-response.dto";
import {
  DEFAULT_SORT_FIELD,
  DEFAULT_SORT_ORDER,
  PAGINATION,
  ResponseMessages,
  SORT_FIELDS,
  USER,
} from "src/common/constants";
import { UpdateUserDto } from "./dto/update-user.dto";
import { MessageResponseDto } from "./dto/message-response..dto";
import { PaginatedUsersResponseDto } from "./dto/paginated-users-response.dto";

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async createUser(dto: CreateUserDto): Promise<UserResponseDto> {
    const hashedPassword = await bcrypt.hash(dto.password, 10);
    const user = await this.prisma.user.create({
      data: { ...dto, password: hashedPassword },
    });

    return {
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role,
      status: user.status,
    };
  }

  async getUserById(id: number): Promise<UserResponseDto> {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        username: true,
        email: true,
        role: true,
        status: true,
      },
    });

    if (!user) throw new NotFoundException(ResponseMessages.NOT_FOUND);
    return user as UserResponseDto;
  }

  async getAllUsers(query: QueryUsersDto): Promise<PaginatedUsersResponseDto> {
    let {
      role,
      status,
      search,
      sort = DEFAULT_SORT_FIELD,
      order = DEFAULT_SORT_ORDER,
      page = PAGINATION.DEFAULT_PAGE,
      size = PAGINATION.DEFAULT_SIZE,
    } = query;

    if (page <= 0 || size <= 0)
      throw new BadRequestException(ResponseMessages.INVALID_PAGE_OR_LIMIT);

    const where: Prisma.UserWhereInput = {};

    if (role) where.role = role;
    if (status) where.status = status;

    if (search) {
      where.OR = [
        { username: { contains: search } },
        { email: { contains: search } },
      ];
    }

    const sortField = SORT_FIELDS.includes(sort) ? sort : DEFAULT_SORT_FIELD;

    const orderDirection: Prisma.SortOrder =
      order.toLowerCase() === "asc" ? "asc" : DEFAULT_SORT_ORDER;

    const users = await this.prisma.user.findMany({
      where,
      orderBy: { [sortField]: orderDirection },
      skip: (page - 1) * size,
      take: size,
      select: {
        id: true,
        username: true,
        email: true,
        role: true,
        status: true,
      },
    });

    const total = await this.prisma.user.count({ where });

    return { users, total, page, size };
  }

  async updateUser(
    id: number,
    dto: UpdateUserDto,
    userId: number,
  ): Promise<UserResponseDto> {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) throw new NotFoundException(ResponseMessages.NOT_FOUND);

    const updateUser = await this.prisma.user.update({
      where: { id },
      data: dto,
    });

    await this.prisma.userActivityLog.create({
      data: {
        user_id: userId,
        action_type: USER.USER_UPDATED,
        description: USER.PROFILE_UPDATE.replace(
          "{username}",
          user.username,
        ).replace("{data}", JSON.stringify(dto)),
      },
    });

    return {
      id: updateUser.id,
      username: updateUser.username,
      email: updateUser.email,
      role: updateUser.role,
      status: updateUser.status,
    };
  }

  async suspendUser(id: number): Promise<MessageResponseDto> {
    const user = this.prisma.user.findUnique({ where: { id } });
    if (!user) throw new NotFoundException(ResponseMessages.NOT_FOUND);
    await this.prisma.user.update({
      where: { id },
      data: { status: "suspended" },
    });

    return { message: ResponseMessages.SUSPENDED_SUCCESS };
  }
}
