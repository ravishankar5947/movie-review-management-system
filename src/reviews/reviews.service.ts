import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { PrismaService } from "src/prisma/prisma.service";
import { ReviewCreateDto } from "./dto/review-create.dto";
import {
  ReviewItemResponseDto,
  ReviewListResponseDto,
} from "./dto/review-response.dto";
import {
  DEFAULT_SORT_FIELD,
  PAGINATION,
  ResponseMessages,
} from "src/common/constants";
import { ReviewFilterDto } from "./dto/review-filter.dto";
import { ReviewUpdateDto } from "./dto/review-update.dto";
import { ReviewLikeResponseDto } from "./dto/review-like-response.dto";

@Injectable()
export class ReviesService {
  constructor(private readonly prisma: PrismaService) {}

  async createReview(
    dto: ReviewCreateDto,
    userId: number,
  ): Promise<ReviewItemResponseDto> {
    const { movie_id, rating, comment } = dto;

    const movie = await this.prisma.movie.findUnique({
      where: { id: movie_id },
      select: { status: true },
    });

    if (!movie) throw new NotFoundException(ResponseMessages.MOVIE_NOT_FOUND);

    const existing = await this.prisma.review.findFirst({
      where: { user_id: userId, movie_id },
    });

    if (existing)
      throw new BadRequestException(ResponseMessages.ALREADY_REVIEWED);

    const review = await this.prisma.review.create({
      data: {
        movie_id,
        user_id: userId,
        rating,
        comment: comment || "",
      },
      select: {
        movie_id: true,
        rating: true,
        comment: true,
        user: {
          select: {
            id: true,
            username: true,
            role: true,
          },
        },
      },
    });

    const aggregate = await this.prisma.review.aggregate({
      where: { id: movie_id },
      _avg: { rating: true },
    });

    await this.prisma.movie.update({
      where: { id: review.movie_id },
      data: { rating: aggregate._avg.rating || 0 },
    });

    return {
      movie_id: review.movie_id,
      rating: review.rating,
      comment: review.comment,
      user: {
        id: review.user.id,
        username: review.user.username,
        role: review.user.role,
      },
    };
  }

  async getReviewbyMovieId(
    movieId: number,
    query: ReviewFilterDto,
  ): Promise<ReviewListResponseDto> {
    const {
      page = PAGINATION.DEFAULT_PAGE,
      size = PAGINATION.DEFAULT_SIZE,
      sort = PAGINATION.DEFAULT_SORT,
      ratingFrom,
      userId,
    } = query;

    const [sortField, sortOrder] = sort.split(",");

    const field = PAGINATION.SORT_FIELDS.includes(sortField)
      ? sortField
      : DEFAULT_SORT_FIELD;

    const order: "asc" | "desc" =
      sortOrder?.toLowerCase() === "asc" ? "asc" : "desc";

    const where: Record<string, unknown> = { movie_id: movieId };

    if (ratingFrom) where.rating = { gte: Number(ratingFrom) };
    if (userId) where.user_id = Number(userId);

    const movie = await this.prisma.movie.findUnique({
      where: { id: movieId },
      select: { id: true, title: true, rating: true },
    });

    if (!movie)
      throw new NotFoundException(ResponseMessages.MOVIE_NOT_FOUND(movieId));

    const reviews = await this.prisma.review.findMany({
      where,
      orderBy: { [field]: order },
      skip: (page - 1) * size,
      take: size,
      select: {
        movie_id: true,
        comment: true,
        rating: true,
        user: {
          select: {
            id: true,
            username: true,
            role: true,
          },
        },
      },
    });

    const total = await this.prisma.review.count({ where });

    return {
      movieTitle: movie.title,
      Rating: Number(movie.rating?.toFixed(1)) || 0,
      total,
      page,
      size,
      reviews: reviews.map((r) => ({
        movie_id: r.movie_id,
        rating: r.rating,
        comment: r.comment,
        user: {
          id: r.user.id,
          username: r.user.username,
          role: r.user.role,
        },
      })),
    };
  }

  async updateReview(
    reviewId: number,
    dto: ReviewUpdateDto,
    userId: number,
  ): Promise<void> {
    const review = await this.prisma.review.findUnique({
      where: { id: reviewId },
      include: { movie: true },
    });

    if (!review) throw new NotFoundException(ResponseMessages.REVIEW_NOT_FOUND);
    if (review.user_id !== userId) {
      throw new ForbiddenException(ResponseMessages.REVIEW_FORBIDEEN);
    }

    await this.prisma.review.update({
      where: { id: reviewId },
      data: { ...dto },
    });

    const aggregate = await this.prisma.review.aggregate({
      where: { movie_id: review.movie_id },
      _avg: { rating: true },
    });

    await this.prisma.movie.update({
      where: { id: review.movie_id },
      data: { rating: aggregate._avg.rating || 0 },
    });
  }

  async deleteReview(
    reviewId: number,
    userId: number,
    role: string,
  ): Promise<void> {
    const review = await this.prisma.review.findUnique({
      where: { id: reviewId },
    });

    if (!review) throw new NotFoundException(ResponseMessages.REVIEW_NOT_FOUND);

    if (review.user_id !== userId && role !== "admin")
      throw new ForbiddenException(ResponseMessages.REVIEW_FORBIDEEN);

    await this.prisma.review.delete({
      where: { id: reviewId },
    });

    const aggregate = await this.prisma.review.aggregate({
      where: { movie_id: review.movie_id },
      _avg: { rating: true },
    });

    await this.prisma.movie.update({
      where: { id: review.movie_id },
      data: { rating: aggregate._avg.rating || 0 },
    });
  }

  async likeReview(
    reviewId: number,
    userId: number,
  ): Promise<ReviewLikeResponseDto> {
    const review = await this.prisma.review.findUnique({
      where: { id: reviewId },
    });

    if (!review) throw new NotFoundException(ResponseMessages.REVIEW_NOT_FOUND);

    const existingLike = await this.prisma.reviewLike.findFirst({
      where: { review_id: reviewId, user_id: userId },
    });

    if (existingLike)
      throw new BadRequestException(ResponseMessages.REVIEW_ALREADY_LIKED);

    await this.prisma.reviewLike.create({
      data: { review_id: reviewId, user_id: userId },
    });

    const likeCount = await this.prisma.reviewLike.count({
      where: { review_id: reviewId },
    });

    return {
      message: ResponseMessages.REVIEW_LIKED,
      likeCount,
    };
  }
}
