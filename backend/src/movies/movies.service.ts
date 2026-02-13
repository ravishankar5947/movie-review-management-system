import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from "@nestjs/common";
import { PrismaService } from "src/prisma/prisma.service";
import { MovieCreateDto } from "./dto/movie-create.dto";
import { MovieFilterDto } from "./dto/movie-filter.dto";
import { MovieUpdateDto } from "./dto/movie-update.dto";
import {
  MovieItemResponseDto,
  MovieListResponseDto,
} from "./dto/movie-response.dto";
import {
  DEFAULT_SORT_FIELD_R,
  DEFAULT_SORT_ORDER,
  MOVIE_SORT_FIELDS,
  PAGINATION,
  ResponseMessages,
} from "src/common/constants";

@Injectable()
export class MoviesService {
  constructor(private prisma: PrismaService) {}

  async createMovie(
    data: MovieCreateDto,
    userId: number,
  ): Promise<MovieItemResponseDto> {
    const movie = await this.prisma.movie.create({
      data: {
        ...data,
        created_by: userId,
        approved: false,
        status: "active",
      },
      include: {
        creator: {
          select: { id: true, username: true, role: true },
        },
      },
    });

    return {
      id: movie.id,
      title: movie.title,
      release_year: movie.release_year,
      genre: movie.genre,
      language: movie.language,
      cast: movie.cast,
      rating: movie.rating,
      creator: movie.creator,
    };
  }

  async getMovies(query: MovieFilterDto): Promise<MovieListResponseDto> {
    const {
      page = PAGINATION.DEFAULT_PAGE,
      size = PAGINATION.DEFAULT_SIZE,
      sort = PAGINATION.DEFAULT_ORDER,
      order = DEFAULT_SORT_ORDER,
      ...filters
    } = query;

    if (page <= 0 || size <= 0)
      throw new BadRequestException(ResponseMessages.INVALID_PAGE_OR_LIMIT);

    const sortField = MOVIE_SORT_FIELDS.includes(sort)
      ? sort
      : DEFAULT_SORT_FIELD_R;

    const sortOrder =
      order === "asc" || order === "desc" ? order : DEFAULT_SORT_ORDER;

    const where: Record<string, any> = { status: "active", approved: true };
    if (filters.title) where.title = { contains: filters.title };
    if (filters.genre) where.genre = { contains: filters.genre };
    if (filters.language) where.language = filters.language;
    if (filters.cast) where.cast = { contains: filters.cast };
    if (filters.ratingFrom) where.rating = { gte: Number(filters.ratingFrom) };

    const [movies, total] = await Promise.all([
      this.prisma.movie.findMany({
        where,
        orderBy: { [sortField]: sortOrder },
        skip: (page - 1) * size,
        take: size,
        include: {
          creator: { select: { id: true, username: true, role: true } },
        },
      }),
      this.prisma.movie.count({ where }),
    ]);
    return {
      total,
      page,
      size,
      movies: movies.map((m) => ({
        id: m.id,
        title: m.title,
        release_year: m.release_year,
        genre: m.genre,
        language: m.language,
        cast: m.cast,
        rating: m.rating,
        creator: m.creator,
      })),
    };
  }

  async getMovieById(id: number): Promise<MovieItemResponseDto> {
    const movie = await this.prisma.movie.findUnique({
      where: { id },
      include: {
        creator: { select: { id: true, username: true, role: true } },
        reviews: true,
      },
    });

    if (!movie || movie.status !== "active" || !movie.approved)
      throw new NotFoundException(ResponseMessages.MOVIE_NOT_FOUND(id));

    return {
      id: movie.id,
      title: movie.title,
      release_year: movie.release_year,
      genre: movie.genre,
      language: movie.language,
      cast: movie.cast,
      rating: movie.rating,
      creator: movie.creator,
    };
  }

  async approveMovie(id: number): Promise<void> {
    const movie = await this.prisma.movie.findUnique({ where: { id } });
    if (!movie)
      throw new NotFoundException(ResponseMessages.MOVIE_NOT_FOUND(id));

    if (movie.approved)
      throw new BadRequestException(
        ResponseMessages.MOVIE_ALREADY_APPROVED(id),
      );

    await this.prisma.movie.update({
      where: { id },
      data: { approved: true },
    });
  }

  async updateMovie(id: number, data: MovieUpdateDto): Promise<void> {
    const movie = await this.prisma.movie.findUnique({ where: { id } });
    if (!movie)
      throw new NotFoundException(ResponseMessages.MOVIE_NOT_FOUND(id));

    const changes: Record<string, any> = {};
    Object.keys(data).forEach((key) => {
      if (movie[key] !== data[key])
        changes[key] = { before: movie[key], after: data[key] };
    });

    if (Object.keys(changes).length > 0) {
      await this.prisma.version.create({
        data: { movieId: id, changes },
      });
    }

    await this.prisma.movie.update({
      where: { id },
      data,
    });
  }

  async deleteMovie(id: number): Promise<void> {
    const movie = await this.prisma.movie.findUnique({ where: { id } });
    if (!movie)
      throw new NotFoundException(ResponseMessages.MOVIE_NOT_FOUND(id));

    await this.prisma.movie.update({
      where: { id },
      data: { status: "deleted" },
    });

    await this.prisma.watchlist.deleteMany({ where: { movie_id: id } });
    await this.prisma.recommendation.deleteMany({
      where: { recommended_movie_id: id },
    });
  }
}
