import { IsOptional, IsEnum, IsInt, Min, Max, IsIn } from "class-validator";
import { Type } from "class-transformer";
import { WatchStatus } from "@prisma/client";
import { PAGINATION, SORT_ORDER } from "src/common/constants";

export class WatchlistFilterDto {
  @IsOptional()
  @IsEnum(WatchStatus)
  status?: WatchStatus;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = PAGINATION.DEFAULT_PAGE;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(PAGINATION.DEFAULT_SIZE)
  size?: number = PAGINATION.DEFAULT_SIZE;

  @IsOptional()
  @IsIn(["added_at", "created_at"])
  sort?: string = "created_at";

  @IsOptional()
  @IsIn(SORT_ORDER)
  order?: "asc" | "desc" = "desc";
}
