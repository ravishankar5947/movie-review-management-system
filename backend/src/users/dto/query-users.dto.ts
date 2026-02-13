import {
  IsOptional,
  IsEnum,
  IsString,
  IsIn,
  IsInt,
  Min,
  Max,
  IsPositive,
} from "class-validator";
import { Type } from "class-transformer";
import { Role, Status } from "@prisma/client";
import {
  DEFAULT_SORT_FIELD,
  DEFAULT_SORT_ORDER,
  PAGINATION,
  ResponseMessages,
  SORT_FIELDS,
  SORT_ORDER,
} from "src/common/constants";

export class QueryUsersDto {
  @IsOptional()
  @IsEnum(Role)
  role?: Role;

  @IsOptional()
  @IsEnum(Status)
  status?: Status;

  @IsOptional()
  @IsString()
  search?: string;

  @IsOptional()
  @IsString()
  @IsIn(SORT_FIELDS, { message: ResponseMessages.INVALID_SORT_FIELD })
  sort?: string = DEFAULT_SORT_FIELD;

  @IsOptional()
  @IsIn(SORT_ORDER, { message: ResponseMessages.INVALID_SORT_ORDER })
  order?: "asc" | "desc" = DEFAULT_SORT_ORDER;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @IsPositive()
  page?: number = PAGINATION.DEFAULT_PAGE;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @IsPositive()
  size?: number = PAGINATION.DEFAULT_SIZE;
}
