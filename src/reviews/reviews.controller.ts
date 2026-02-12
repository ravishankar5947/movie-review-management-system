import {
  Body,
  Controller,
  Get,
  Post,
  UseGuards,
  Req,
  Param,
  ParseIntPipe,
  Query,
  Put,
  Delete,
  HttpCode,
} from "@nestjs/common";
import { JwtAuthGuard } from "src/auth/guards/jwt-auth.guard";
import { ReviewCreateDto } from "./dto/review-create.dto";
import { ReviesService } from "./reviews.service";
import { ReviewFilterDto } from "./dto/review-filter.dto";
import {
  ReviewItemResponseDto,
  ReviewListResponseDto,
} from "./dto/review-response.dto";
import { ReviewUpdateDto } from "./dto/review-update.dto";
import type { AuthenticatedRequest } from "src/common/interface/authenticated-request.interface";
import { ReviewLikeResponseDto } from "./dto/review-like-response.dto";
import { RolesGuard } from "src/auth/guards/roles.guard";
import { Roles } from "src/auth/decorators/roles.decorator";
import { Role } from "@prisma/client";

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller("reviews")
export class ReviewsController {
  constructor(private readonly reviewService: ReviesService) {}

  @Post()
  async createReview(
    @Body() dto: ReviewCreateDto,
    @Req() req: AuthenticatedRequest,
  ): Promise<ReviewItemResponseDto> {
    return this.reviewService.createReview(dto, req.user.userId);
  }

  @Get("by-movie/:id")
  async getReviewsByMovie(
    @Param("id", ParseIntPipe) movieId: number,
    @Query() query: ReviewFilterDto,
  ): Promise<ReviewListResponseDto> {
    return this.reviewService.getReviewbyMovieId(movieId, query);
  }

  @Put(":id")
  async updateReview(
    @Param("id", ParseIntPipe) reviewId: number,
    @Body() dto: ReviewUpdateDto,
    @Req() req: AuthenticatedRequest,
  ): Promise<void> {
    await this.reviewService.updateReview(reviewId, dto, req.user.userId);
  }

  @Delete(":id")
  @Roles(Role.admin, Role.user)
  async deleteReview(
    @Param("id", ParseIntPipe) reviewId: number,
    @Req() req: AuthenticatedRequest,
  ): Promise<void> {
    await this.reviewService.deleteReview(
      reviewId,
      req.user.userId,
      req.user.role,
    );
  }

  @Post(":id/like")
  async likeReview(
    @Param("id", ParseIntPipe) reviewId: number,
    @Req() req: AuthenticatedRequest,
  ): Promise<ReviewLikeResponseDto> {
    return this.reviewService.likeReview(reviewId, req.user.userId);
  }
}
