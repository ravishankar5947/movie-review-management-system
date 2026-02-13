import {
  IsString,
  IsNotEmpty,
  IsInt,
  IsOptional,
  IsNumber,
  Min,
  Max,
  IsIn,
} from "class-validator";
import { MOVIE_STATUS } from "src/common/constants";

export class MovieCreateDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsString()
  @IsNotEmpty()
  genre: string;

  @IsString()
  @IsNotEmpty()
  language: string;

  @IsString()
  @IsNotEmpty()
  director: string;

  @IsString()
  @IsNotEmpty()
  cast: string;

  @IsInt()
  @Min(1800)
  @Max(new Date().getFullYear())
  release_year: number;

  @IsOptional()
  @IsString()
  poster_url?: string;

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(10)
  rating?: number;

  @IsOptional()
  @IsString()
  @IsIn(MOVIE_STATUS)
  status?: string;
}
