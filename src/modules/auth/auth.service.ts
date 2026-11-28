import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { OtpService } from "../otp/otp.service.js";
import { SendOtpDto, VerifyOtpDto } from "../otp/dto/otp.dto.js";
import { TokenService } from "./token.service.js";
import { UserEntity } from "../user/entities/user.entity.js";
import { Repository } from "typeorm";

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>,

    private otpService: OtpService,
    private tokenService: TokenService,
  ) {}

  sendOtp = async ({ email }: SendOtpDto) => {
    return this.otpService.sendOtp(email);
  };

  verifyOtp = async (verifyOtpDto: VerifyOtpDto) => {
    const isOtpVerified = await this.otpService.verifyOtp(verifyOtpDto);
    const user = await this.userRepository.findOneBy({
      email: verifyOtpDto.email,
    });

    if (!isOtpVerified) throw new UnauthorizedException("Login to you account");

    if (!user) throw new BadRequestException("User with this email not exists");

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

    const user = await this.userRepository.findOneBy({ id: userId, email });

    if (!user) throw new UnauthorizedException("login again");

    return user;
  };
}
