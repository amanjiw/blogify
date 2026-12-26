import { UserEntity } from "../../modules/user/entities/user.entity.ts";

declare global {
  namespace Express {
    interface Request {
      user?: UserEntity;
    }
  }
}


export {};