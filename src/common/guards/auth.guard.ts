import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { isJWT } from "class-validator";
import { Request } from "express";
import { AuthService } from "../../modules/auth/auth.service.js";

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private authService: AuthService) {}

  async canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest<Request>();

    const token = this.extractToken(request);

    request.user = await this.authService.validateAccesTokenAndGetUser(token);

    return true;
  }

  protected extractToken = (request: Request) => {
    const authorization = request.headers.authorization;

    if (!authorization || authorization.trim() === "")
      throw new UnauthorizedException("login to you account");

    const [type, token] = authorization.split(" ");
    console.log(authorization, "DDD");

    if (type.toLowerCase() !== "bearer" || !token || !isJWT(token))
      throw new UnauthorizedException("login to you account");

    return token;
  };
}
