import { JwtPayload } from "src/auth/types/jwt-payload.type";

export type RequestWithUser = Request & { user: JwtPayload };
