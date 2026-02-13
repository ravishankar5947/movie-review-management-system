import { WatchStatus } from "@prisma/client";
export class WatchlistItemDto {
  id: number;
  movie_id: number;
  title: string;
  genre: string;
  status: WatchStatus;
  created_at: Date;
}

export class WatchlistListResponseDto {
  total: number;
  page: number;
  size: number;
  watchlist: WatchlistItemDto[];
}
