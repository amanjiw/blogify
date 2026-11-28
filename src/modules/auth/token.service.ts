import { JwtService } from "@nestjs/jwt";
import { TOtpPayload } from "./types/payload.type.js";
import { Injectable, UnauthorizedException } from "@nestjs/common";


@Injectable()
export class TokenService {
  constructor(private jwt: JwtService) {}

  // CREATE OTP-TOKEN
  createOtpToken = (payload: TOtpPayload) => {
    const token = this.jwt.sign(payload, {
      secret: process.env.OTP_TOKEN_SECRET,
      expiresIn: 60 * 2,
    });

    return token;
  };

  // VERIFY OTP-TOKEN
  verifyOtpToken = (token: string):TOtpPayload => {
    try {
      return this.jwt.verify(token, { secret: process.env.OTP_TOKEN_SECRET });
    } catch (error) {
      throw new UnauthorizedException("try to login again");
    }
  };
}
