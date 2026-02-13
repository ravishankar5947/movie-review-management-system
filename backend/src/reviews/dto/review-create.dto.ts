import { IsInt, Min, Max, IsOptional, IsString } from "class-validator";

export class ReviewCreateDto {
  @IsInt()
  movie_id: number;

  @IsInt()
  @Min(1)
  @Max(10)
  rating: number;

  @IsOptional()
  @IsString()
  comment?: string;
}
