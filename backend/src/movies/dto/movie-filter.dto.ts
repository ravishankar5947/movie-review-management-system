import { Res } from "@nestjs/common";
import { Type } from "class-transformer";
import {
  IsOptional,
  IsString,
  Min,
  IsNumber,
  IsIn,
  Max,
  IsPositive,
} from "class-validator";
import {
  PAGINATION,
  SORT_ORDER,
  DEFAULT_SORT_ORDER,
  ResponseMessages,
  DEFAULT_SORT_FIELD_R,
  MOVIE_SORT_FIELDS,
} from "src/common/constants";

export class MovieFilterDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  genre?: string;

  @IsOptional()
  @IsString()
  language?: string;

  @IsOptional()
  @IsString()
  cast?: string;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1, { message: ResponseMessages.MIN_RATING })
  @Max(10, { message: ResponseMessages.MAX_RATING })
  ratingFrom?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1, { message: ResponseMessages.MIN_PAGE })
  @IsPositive()
  page?: number = PAGINATION.DEFAULT_PAGE;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1, { message: ResponseMessages.MIN_SIZE })
  @IsPositive()
  size?: number = PAGINATION.DEFAULT_SIZE;

  @IsOptional()
  @IsString()
  @IsIn(MOVIE_SORT_FIELDS, { message: ResponseMessages.INVALID_SORT_FIELD })
  sort?: string = DEFAULT_SORT_FIELD_R;

  @IsOptional()
  @IsString()
  @IsIn(SORT_ORDER, { message: ResponseMessages.INVALID_SORT_ORDER })
  order?: "asc" | "desc" = DEFAULT_SORT_ORDER;
}
