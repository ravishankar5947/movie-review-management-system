import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { PrismaService } from "src/prisma/prisma.service";
import { WatchlistCreateDto } from "./dto/watchlist-create.dto";
import { Prisma, WatchStatus } from "@prisma/client";
import { WatchlistResponseDto } from "./dto/watchlist-response.dto";
import { PAGINATION, ResponseMessages } from "src/common/constants";
import { WatchlistItemDto } from "./dto/watchlist-list-response.dto";
import { WatchlistFilterDto } from "./dto/watchlist-filter.dto";
import { WatchlistListResponseDto } from "./dto/watchlist-list-response.dto";
@Injectable()
export class WatchlistService {
  constructor(private readonly prisma: PrismaService) {}

  async addToWatchlist(
    movieId: number,
    dto: WatchlistCreateDto,
    userId: number,
  ): Promise<WatchlistResponseDto> {
    const movie = await this.prisma.movie.findUnique({
      where: { id: movieId, status: "active" },
    });
    if (!movie) throw new NotFoundException(ResponseMessages.MOVIE_NOT_FOUND);

    const existing = await this.prisma.watchlist.findFirst({
      where: { user_id: userId, movie_id: movieId },
    });
    if (existing)
      throw new BadRequestException(ResponseMessages.ALREADY_IN_WATCHLIST);

    const newEntry = await this.prisma.watchlist.create({
      data: {
        user_id: userId,
        movie_id: movieId,
        status: dto.status,
      },
    });

    return {
      id: newEntry.id,
      user_id: newEntry.user_id,
      movie_id: newEntry.movie_id,
      status: newEntry.status as WatchStatus,
      created_at: newEntry.created_at,
    };
  }

  async addMultipleToWatchlist(
    dto: WatchlistCreateDto,
    userId: number,
  ): Promise<WatchlistResponseDto[]> {
    if (!dto.movie_ids || dto.movie_ids.length === 0)
      throw new BadRequestException(ResponseMessages.MOVIE_IDS_REQUIRED);

    const movies = await this.prisma.movie.findMany({
      where: {
        id: { in: dto.movie_ids },
        status: "active",
      },
    });

    if (movies.length !== dto.movie_ids.length)
      throw new NotFoundException(ResponseMessages.SOME_MOVIES_NOT_FOUND);

    const existing = await this.prisma.watchlist.findMany({
      where: { user_id: userId, movie_id: { in: dto.movie_ids } },
    });

    const existingIds = existing.map((e) => e.movie_id);
    const newMovieIds = dto.movie_ids.filter((id) => !existingIds.includes(id));

    if (newMovieIds.length === 0)
      throw new BadRequestException(ResponseMessages.ALREADY_IN_WATCHLIST);

    const created = await this.prisma.watchlist.createMany({
      data: newMovieIds.map((id) => ({
        user_id: userId,
        movie_id: id,
        status: dto.status || WatchStatus.TO_WATCH,
      })),
    });

    const newEntries = await this.prisma.watchlist.findMany({
      where: { user_id: userId, movie_id: { in: newMovieIds } },
    });

    return newEntries.map(
      (entry): WatchlistResponseDto => ({
        id: entry.id,
        user_id: entry.user_id,
        movie_id: entry.movie_id,
        status: entry.status as WatchStatus,
        created_at: entry.created_at,
      }),
    );
  }

  async getUserWatchlist(
    userId: number,
    query: WatchlistFilterDto,
  ): Promise<WatchlistListResponseDto> {
    const page = query.page ?? PAGINATION.DEFAULT_PAGE;
    const size = query.size ?? PAGINATION.DEFAULT_SIZE;
    const skip = (page - 1) * size;

    const where: Prisma.WatchlistWhereInput = {
      user_id: userId,
      ...(query.status ? { status: query.status } : {}),
    };

    const [total, items] = await this.prisma.$transaction([
      this.prisma.watchlist.count({ where }),
      this.prisma.watchlist.findMany({
        where,
        include: {
          movie: {
            select: {
              id: true,
              title: true,
              genre: true,
            },
          },
        },
        orderBy: {
          [query.sort || "created_at"]: query.order || "desc",
        },
        skip,
        take: size,
      }),
    ]);

    const watchlist: WatchlistItemDto[] = items.map((entry) => ({
      id: entry.id,
      movie_id: entry.movie.id,
      title: entry.movie.title,
      genre: entry.movie.genre,
      status: entry.status as WatchStatus,
      created_at: entry.created_at,
    }));

    return {
      total,
      page,
      size,
      watchlist,
    };
  }
}
