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


    if (request.method === 'OPTIONS') return true;

    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    const token = this.extractToken(request, isPublic);

    if (!token) {
      request.user = undefined;
      return true;
    }

    request.user = await this.authService.validateAccesTokenAndGetUser(token);

    return true;
  }

  protected extractToken = (request: Request, isPublic: boolean) => {
    const authorization = request.headers.authorization;

    if (!authorization || authorization.trim() === "") {
      if (isPublic) return null;

      throw new UnauthorizedException("login to you account");
    }

    const [type, token] = authorization.split(" ");

    if (type.toLowerCase() !== "bearer" || !token || !isJWT(token))
      throw new UnauthorizedException("login to you account");

    return token;
  };
}
