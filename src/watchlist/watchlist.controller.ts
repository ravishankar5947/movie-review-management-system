import {
  Body,
  Controller,
  Param,
  Post,
  Req,
  UseGuards,
  ParseIntPipe,
  Query,
  Get,
} from "@nestjs/common";
import { JwtAuthGuard } from "src/auth/guards/jwt-auth.guard";
import { WatchlistService } from "./watchlist.service";
import { WatchlistCreateDto } from "./dto/watchlist-create.dto";
import { WatchlistResponseDto } from "./dto/watchlist-response.dto";
import type { AuthenticatedRequest } from "src/common/interface/authenticated-request.interface";
import { WatchlistFilterDto } from "./dto/watchlist-filter.dto";
import { WatchlistListResponseDto } from "./dto/watchlist-list-response.dto";

@Controller("watchlist")
@UseGuards(JwtAuthGuard)
export class WatchlistController {
  constructor(private readonly watchlistService: WatchlistService) {}

  @Post(":movie_id")
  async addToWatchlist(
    @Param("movie_id", ParseIntPipe) movieId: number,
    @Body() dto: WatchlistCreateDto,
    @Req() req: AuthenticatedRequest,
  ): Promise<WatchlistResponseDto> {
    const userId = req.user.userId;
    return this.watchlistService.addToWatchlist(movieId, dto, userId);
  }

  @Post()
  async addMultipleToWatchlist(
    @Body() dto: WatchlistCreateDto,
    @Req() req: AuthenticatedRequest,
  ): Promise<WatchlistResponseDto[]> {
    const userId = req.user.userId;
    return this.watchlistService.addMultipleToWatchlist(dto, userId);
  }

  @Get()
  async getUserWatchlist(
    @Req() req: AuthenticatedRequest,
    @Query() query: WatchlistFilterDto,
  ): Promise<WatchlistListResponseDto> {
    const userId = req.user.userId;
    return this.watchlistService.getUserWatchlist(userId, query);
  }
}
