import {
  Controller,
  Post,
  Get,
  Put,
  Delete,
  Param,
  Body,
  Query,
  ParseIntPipe,
  UseGuards,
  Req,
  HttpCode,
} from "@nestjs/common";
import { MoviesService } from "./movies.service";
import { JwtAuthGuard } from "src/auth/guards/jwt-auth.guard";
import { RolesGuard } from "src/auth/guards/roles.guard";
import { Roles } from "src/auth/decorators/roles.decorator";
import { Role } from "@prisma/client";
import { MovieCreateDto } from "./dto/movie-create.dto";
import { MovieFilterDto } from "./dto/movie-filter.dto";
import { MovieUpdateDto } from "./dto/movie-update.dto";
import type { AuthenticatedRequest } from "src/common/interface/authenticated-request.interface";
import {
  MovieItemResponseDto,
  MovieListResponseDto,
} from "./dto/movie-response.dto";

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller("movies")
export class MoviesController {
  constructor(private readonly moviesService: MoviesService) {}

  @Post()
  @Roles(Role.admin)
  async createMovie(
    @Body() dto: MovieCreateDto,
    @Req() req: AuthenticatedRequest,
  ): Promise<MovieItemResponseDto> {
    return await this.moviesService.createMovie(dto, req.user.userId);
  }

  @Get("all")
  async getMovies(
    @Query() query: MovieFilterDto,
  ): Promise<MovieListResponseDto> {
    return this.moviesService.getMovies(query);
  }

  @Get(":id")
  async getMovieById(
    @Param("id", ParseIntPipe) id: number,
  ): Promise<MovieItemResponseDto> {
    return this.moviesService.getMovieById(id);
  }

  @Put(":id/approve")
  @Roles(Role.admin)
  @HttpCode(204)
  async approveMovie(@Param("id", ParseIntPipe) id: number): Promise<void> {
    await this.moviesService.approveMovie(id);
  }

  @Put(":id")
  @Roles(Role.admin)
  @HttpCode(204)
  async updateMovie(
    @Param("id", ParseIntPipe) id: number,
    @Body() dto: MovieUpdateDto,
  ): Promise<void> {
    await this.moviesService.updateMovie(id, dto);
  }

  @Delete(":id")
  @Roles(Role.admin)
  @HttpCode(204)
  async deleteMovie(@Param("id", ParseIntPipe) id: number): Promise<void> {
    await this.moviesService.deleteMovie(id);
  }
}
