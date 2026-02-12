import { Role, Status } from "@prisma/client";
import { IsOptional, IsIn } from "class-validator";
import { USER_ROLES, USER_STATUS } from "src/common/constants";

export class UpdateUserDto {
  @IsOptional()
  @IsIn(USER_ROLES)
  role?: Role;

  @IsOptional()
  @IsIn(USER_STATUS)
  status?: Status;
}
