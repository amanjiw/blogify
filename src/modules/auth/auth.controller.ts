import { Body, Controller, Post } from "@nestjs/common";
import { AuthService } from "./auth.service.js";
import { ApiConsumes, ApiTags } from "@nestjs/swagger";
import { SwaggerConsumesType } from "../../common/enums/swagger-consumes.enum.js";
import { SendOtpDto, VerifyOtpDto } from "../otp/dto/otp.dto.js";
import { SignupDto } from "./dto/auth.dtio.js";

@Controller("auth")
@ApiTags("Auth")
@ApiConsumes(SwaggerConsumesType.URL_ENCODED, SwaggerConsumesType.JSON)
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("/send-otp")
  sendOtp(@Body() sendOtpDto: SendOtpDto) {
    return this.authService.sendOtp(sendOtpDto);
  }

  @Post("/verify-otp")
  verifyOtp(
    @Body()
    verifyOtpDto: VerifyOtpDto,
  ) {
    return this.authService.verifyOtp(verifyOtpDto);
  }

  @Post("/signup")
  async signup(@Body() signupDto: SignupDto) {
    return this.authService.signup(signupDto);
  }
}
