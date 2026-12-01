import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";

import { SignupDto } from "./dto/auth.dtio.js";
import { OtpService } from "../otp/otp.service.js";
import { SendOtpDto, VerifyOtpDto } from "../otp/dto/otp.dto.js";

import { TokenService } from "./token.service.js";
import { UserCoreService } from "../user-core/user-core.service.js";

@Injectable()
export class AuthService {
  constructor(
    private otpService: OtpService,
    private tokenService: TokenService,
    private userCoreService: UserCoreService,
  ) {}

  // SIGNUP
  signup = async (signupDto: SignupDto) => {
    const { email, otp, username } = signupDto;

    const otpIsValid = await this.otpService.verifyOtp({ email, code: otp });

    if (!otpIsValid) throw new UnauthorizedException("otp code is wrong");

    return this.userCoreService.create({ email, username });
  };

  // SEND OTP-CODE
  sendOtp = async ({ email }: SendOtpDto) => {
    return this.otpService.sendOtp(email);
  };

  //VERIFY OTP-CODE
  verifyOtp = async (verifyOtpDto: VerifyOtpDto) => {
    const isOtpVerified = await this.otpService.verifyOtp(verifyOtpDto);
    const user = await this.userCoreService.checkUserExistsByEmail(
      verifyOtpDto.email,
    );

    if (!user) throw new BadRequestException("User with this email not exists");

    if (!isOtpVerified) throw new UnauthorizedException("Login to you account");

    const token = this.tokenService.createOtpToken({
      email: user.email,
      userId: user.id,
    });

    return {
      message: "OK",
      token,
    };
  };

  // VALIDATE ACCESS TOKEN
  validateAccesTokenAndGetUser = async (token: string) => {
    const { email, userId } = this.tokenService.verifyOtpToken(token);

    const user = await this.userCoreService.checkUserExistsByEmail(email);

    if (!user) throw new UnauthorizedException("login again");

    return user;
  };
}
