import { Body, Controller, Post } from "@nestjs/common";
import { AuthService } from "./auth.service.js";
import { ApiConsumes, ApiTags } from "@nestjs/swagger";
import { SwaggerConsumesType } from "../../common/enums/swagger-consumes.enum.js";
import { SendOtpDto, VerifyOtpDto } from "../otp/dto/otp.dto.js";

@Controller("auth")
@ApiTags("Auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("/send-otp")
  @ApiConsumes(SwaggerConsumesType.URL_ENCODED, SwaggerConsumesType.JSON)
  sendOtp(@Body() sendOtpDto: SendOtpDto) {
    return this.authService.sendOtp(sendOtpDto);
  }

  @Post("/verify-otp")
  @ApiConsumes(SwaggerConsumesType.URL_ENCODED, SwaggerConsumesType.JSON)
  verifyOtp(
    @Body()
    verifyOtpDto: VerifyOtpDto,
  ) {
    return this.authService.verifyOtp(verifyOtpDto);
  }
}
