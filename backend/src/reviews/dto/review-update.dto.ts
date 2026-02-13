import { IsOptional, IsString, Max, Min } from "class-validator";

export class ReviewUpdateDto {
  @IsOptional()
  @Min(1)
  @Max(10)
  rating?: number;

  @IsOptional()
  @IsString()
  comment?: string;
}
