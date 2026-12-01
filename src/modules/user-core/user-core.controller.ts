import { Controller } from '@nestjs/common';
import { UserCoreService } from './user-core.service.js';

@Controller('user-core')
export class UserCoreController {
  constructor(private readonly userCoreService: UserCoreService) {}
}
