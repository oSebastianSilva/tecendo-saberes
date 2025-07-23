import { Prisma, User } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateUserDto } from './dtos/create-user.dto';
import { UpdateUserDto } from './dtos/update-user.dto';
export declare class UsersService {
    private prisma;
    constructor(prisma: PrismaService);
    get(): Promise<User[]>;
    find(where: Prisma.UserWhereUniqueInput): Promise<User | null>;
    findOneOrThrow(where: Prisma.UserWhereUniqueInput): Promise<User>;
    create(data: CreateUserDto): Promise<User>;
    update(id: number, data: UpdateUserDto): Promise<User>;
    delete(id: number): Promise<User>;
}
