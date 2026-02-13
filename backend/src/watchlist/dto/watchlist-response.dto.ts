import { WatchStatus } from "@prisma/client";
export class WatchlistResponseDto {
  id: number;
  user_id: number;
  movie_id: number;
  status: WatchStatus;
  created_at: Date;
}
