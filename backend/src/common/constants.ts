export const ResponseMessages = {
  NOT_FOUND: "User not found",
  CREATED_SUCCESS: "User Created Successfully.",
  INVALID_PAGE_OR_LIMIT: "Invalid page or limit value",
  INVALID_SORT_FIELD: "Invalid sort field",
  INVALID_SORT_ORDER: "Invalid sort order",
  MIN_RATING: "Rating must be at least 1.",
  MAX_RATING: "Rating must be at max 10",
  MIN_PAGE: "Page number must be at least 1.",
  MIN_SIZE: "Size must be at least 1.",
  MAX_PAGE_LIMIT: "Page number too large",
  MAX_SIZE_LIMIT: "Size too large",
  ACCESS_DENIED: "Access denied",
  UPDATED_SUCCESS: "User updated successfully",
  SUSPENDED_SUCCESS: "User suspended successfully",
  USER_NOT_FOUND: "User not found in request context",
  AUTH_HEADER_MISSING: "Authorization header missing",
  TOKEN_MISSING: "Authentication Token missing in header",
  TOKEN_INVALID: "Invalid token",
  TOKEN_EXPIRED: "Expired token",
  INVALID_GOOGLE_PROFILE: "Invalid Google profile data received",
  GOOGLE_AUTH_FAILED: "Google authentication failed",
  UNAUTHORIZED_USER: "Invalid or inactive user",
  USER_EXISTS: "User already exists with this email.",
  INVALID_PASSWORD: "Invalid password.",
  LOGIN_SUCCESS: (role: string): string => `Login successful as ${role}.`,
  LOGOUT_SUCCESS: "Logout successful.",
  LOGIN_SESSION_NOT_FOUND: "No active session found for this user.",
  ACCOUNT_SUSPENDED: "Your acccout has been suspended. Plese contact suppoert.",

  // REVIEW
  REVIEW_CREATED_SUCCESS: "Review created successfully",
  INVALID_RATING: "Rating must be between 1 and 10",
  ALREADY_REVIEWED: "You have already reviewed this movie",
  INVALID_SORT:
    'Invalid sort parameter format. Use "field, asc" or "field,desc".',
  REVIEW_NOT_FOUND: "Review not found",
  REVIEW_FORBIDEEN: "You are not authorized to modify this review",
  REVIEW_DELETED: "Review deleted successfully",
  REVIEW_UPDATED: "Review updated successfully",
  REVIEW_LIKED: "Review liked successfully",
  REVIEW_ALREADY_LIKED: "You already liked this review",

  // Movie
  MOVIE_NOT_FOUND: (id: number): string => `Movie with ID ${id} not found`,
  MOVIE_ALREADY_APPROVED: (id: number): string =>
    `Movie with ID ${id} is already approved`,

  SOME_MOVIES_NOT_FOUND: "Some movies not found.",
  ALREADY_IN_WATCHLIST: "Movie already in watchlist.",
  MOVIE_IDS_REQUIRED: "List of movie_ids is required.",
  JWT_ERROR: "JWT_SECRET is not defined in environment variables",

  GOOGLE_MESSAGE : "Redirecting to Google OAuth2 login...",
};
export const DEFAULT_SORT_FIELD = "created_at";
export const DEFAULT_SORT_ORDER = "desc";
export const DEFAULT_SORT_FIELD_R = "release_year";

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_SIZE: 10,
  DEFAULT_SORT: "created_at,desc",
  DEFAULT_ORDER: "release_year",
  SORT_FIELDS: ["created_at", "rating", "user_id", "movie_id"],
};

export const SORT_FIELDS = [
  "id",
  "username",
  "email",
  "role",
  "status",
  "created_at",
  "updated_at",
];

export const SORT_ORDER = ["asc", "desc"];

export const AUTH_CONSTANTS = {
  TOKEN_EXPIRY: 3600,
  SESSION_EXPIRY_MS: 1000 * 60 * 60,
};

export const MOVIE_SORT_FIELDS = [
  "id",
  "title",
  "release_year",
  "rating",
  "created_at",
];

export const jwtConstants = {
  secret: process.env.JWT_SECRET,
  expiresIn: 3600,
};

export const MOVIE_STATUS = ["active", "deleted"];

export const USER = {
  USER_UPDATED: "user updated",
  USER_SUSPENDED: "user suspended",
  PROFILE_UPDATE: `User {username} profile has been updated to {data}`,
};

export const USER_ROLES = ["admin", "user"];

export const USER_STATUS = ["active", "suspended"];

