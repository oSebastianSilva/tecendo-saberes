import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';

// PartialType faz com que todos os campos de CreateUserDto sejam opcionais.
export class UpdateUserDto extends PartialType(CreateUserDto) {}
