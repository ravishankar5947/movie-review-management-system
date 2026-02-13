import { UserResponseDto } from "./user-response.dto";

export class PaginatedUsersResponseDto {
  users!: UserResponseDto[];
  total!: number;
  page!: number;
  size!: number;
}
