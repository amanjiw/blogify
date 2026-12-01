import { Reflector } from "@nestjs/core";
import { Request } from "express";
import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";

import { isJWT } from "class-validator";

import { AuthService } from "../../modules/auth/auth.service.js";
import { IS_PUBLIC_KEY } from "../decorators/public.decorator.js";

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private authService: AuthService,
    private reflector: Reflector,
  ) {}

  async canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest<Request>();
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (isPublic) return true;

    const token = this.extractToken(request);

    request.user = await this.authService.validateAccesTokenAndGetUser(token);

    return true;
  }

  protected extractToken = (request: Request) => {
    const authorization = request.headers.authorization;

    if (!authorization || authorization.trim() === "")
      throw new UnauthorizedException("login to you account");

    const [type, token] = authorization.split(" ");

    if (type.toLowerCase() !== "bearer" || !token || !isJWT(token))
      throw new UnauthorizedException("login to you account");

    return token;
  };
}
