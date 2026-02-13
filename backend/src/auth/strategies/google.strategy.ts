import { Injectable, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PassportStrategy } from "@nestjs/passport";
import {
  Profile,
  Strategy,
  StrategyOptions,
  VerifyCallback,
} from "passport-google-oauth20";
import { ResponseMessages } from "src/common/constants";
import { GoogleProfileDto } from "../dto/google-profile.dto";

@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, "google") {
  constructor(private readonly configService: ConfigService) {
    const options: StrategyOptions = {
      clientID: configService.get<string>("GOOGLE_CLIENT_ID", ""),
      clientSecret: configService.get<string>("GOOGLE_CLIENT_SECRET", ""),
      callbackURL: configService.get<string>("GOOGLE_CALLBACK_URL", ""),
      scope: ["email", "profile"],
    };
    super(options);
  }

  async validate(
    accessToken: string,
    refreshToken: string,
    profile: Profile,
    done: VerifyCallback,
  ): Promise<void> {
    try {
      if (!profile || !profile.emails || profile.emails.length === 0) {
        throw new UnauthorizedException(
          ResponseMessages.INVALID_GOOGLE_PROFILE,
        );
      }

      const { displayName, emails } = profile;

      const user: GoogleProfileDto = {
        username: displayName,
        email: emails[0].value,
      };

      done(null, user);
    } catch {
      done(
        new UnauthorizedException(ResponseMessages.GOOGLE_AUTH_FAILED),
        false,
      );
    }
  }
}
