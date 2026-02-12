import { IsInt, IsOptional, IsString } from "class-validator";
import { Type } from "class-transformer";

export class ReviewFilterDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  page?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  size?: number;

  @IsOptional()
  @IsString()
  sort?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  ratingFrom?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  userId?: number;
}
