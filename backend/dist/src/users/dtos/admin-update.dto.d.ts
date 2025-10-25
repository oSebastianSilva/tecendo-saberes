import { Role } from '@prisma/client';
import { CreateUserDto } from './create-user.dto';
declare const AdminUpdateUserDto_base: import("@nestjs/mapped-types").MappedType<Partial<CreateUserDto>>;
export declare class AdminUpdateUserDto extends AdminUpdateUserDto_base {
    role?: Role;
}
export {};
