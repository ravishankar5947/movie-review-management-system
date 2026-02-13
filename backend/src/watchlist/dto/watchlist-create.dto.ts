import {
  IsOptional,
  IsEnum,
  IsInt,
  IsArray,
  ArrayNotEmpty,
} from "class-validator";
import { Type } from "class-transformer";
import { WatchStatus } from "@prisma/client";
export class WatchlistCreateDto {
  @IsOptional()
  @IsEnum(WatchStatus)
  status?: WatchStatus;

  @IsOptional()
  @IsArray()
  @ArrayNotEmpty()
  @Type(() => Number)
  @IsInt({ each: true })
  movie_ids?: number[];
}
