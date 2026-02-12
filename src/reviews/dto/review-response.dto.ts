export class UserReviewInfoDto {
  id: number;
  username: string;
  role: string;
}

export class ReviewItemResponseDto {
  movie_id: number;
  comment: string;
  rating: number;
  user: UserReviewInfoDto;
}

export class ReviewListResponseDto {
  movieTitle: string;
  Rating: number;
  total: number;
  page: number;
  size: number;
  reviews: ReviewItemResponseDto[];
}

export class ReviewLikeResponseDto {
  message: string;
  likeCount: string;
}
