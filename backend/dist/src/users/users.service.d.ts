import { Prisma, User } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateUserDto } from './dtos/create-user.dto';
import { UpdateUserDto } from './dtos/update-user.dto';
export declare class UsersService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(): Promise<Omit<User, 'password'>[]>;
    findOne(where: Prisma.UserWhereUniqueInput): Promise<Omit<User, 'password'>>;
    findByEmailWithPassword(email: string): Promise<User | null>;
    create(data: CreateUserDto): Promise<User>;
    update(id: number, data: UpdateUserDto): Promise<Omit<User, 'password'>>;
    remove(id: number): Promise<User>;
}
