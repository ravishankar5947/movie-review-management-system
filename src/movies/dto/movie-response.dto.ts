import { Role } from "@prisma/client";

export class MovieItemResponseDto {
  id: number;
  title: string;
  release_year: number;
  genre?: string;
  language?: string;
  cast?: string;
  rating?: number;
  creator: {
    id: number;
    username: string;
    role: Role;
  };
}

export class MovieListResponseDto {
  total: number;
  page: number;
  size: number;
  movies: MovieItemResponseDto[];
}
