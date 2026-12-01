import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { randomInt } from "crypto";
import { InjectRepository } from "@nestjs/typeorm";
import { OtpEntity } from "./entities/otp.entity.js";
import { Repository } from "typeorm";
import { VerifyOtpDto } from "./dto/otp.dto.js";

@Injectable()
export class OtpService {
  constructor(
    @InjectRepository(OtpEntity)
    private otpRepository: Repository<OtpEntity>,
  ) {}

  // SEND OTP-CODE
  sendOtp = async (email: string) => {
    let otp = await this.otpRepository.findOneBy({ email });

    let code = randomInt(10000, 99999).toString();
    let expiresIn = new Date(Date.now() + 1 * 60 * 1000);
    const now = new Date();

    if (otp) {
      if (otp.expiresIn > now)
        throw new BadRequestException("OTP already sent");

      otp.code = code;
      otp.expiresIn = expiresIn;
      await this.otpRepository.save(otp);
    } else {
      otp = this.otpRepository.create({ code, expiresIn, email });
      otp = await this.otpRepository.save(otp);
    }

    return {
      message: "OK",
      data: { code: code },
    };
  };

  // VERIFY OTP-CODE
  verifyOtp = async (verifyOtpDto: VerifyOtpDto) => {
    const { code, email } = verifyOtpDto;
    const otp = await this.otpRepository.findOne({ where: { email } });
    const now = new Date();

    if (!otp) throw new UnauthorizedException("OTP not found");
    
    if (otp.code !== code) throw new UnauthorizedException("Code is invalid");

    if (otp && otp.expiresIn < now)
      throw new UnauthorizedException("Otp has expired.");


    return true;
  };
}
