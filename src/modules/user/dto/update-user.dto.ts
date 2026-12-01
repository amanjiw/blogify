import { PartialType } from '@nestjs/swagger';
import { CreateUserDto } from '../../user-core/dto/userCore.dto.js';

export class UpdateUserDto extends PartialType(CreateUserDto) {}
