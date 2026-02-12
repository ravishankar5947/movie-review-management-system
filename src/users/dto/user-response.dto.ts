import { Role, Status } from "@prisma/client";

export class UserResponseDto {
  id: number;
  username: string;
  email: string;
  role: Role;
  status: Status;
}
