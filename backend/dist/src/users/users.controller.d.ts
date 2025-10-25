import { AdminUpdateUserDto } from './dtos/admin-update.dto';
import { CreateUserDto } from './dtos/create-user.dto';
import { UpdateUserDto } from './dtos/update-user.dto';
import { UsersService } from './users.service';
interface RequestWithUser extends Request {
    user: {
        sub: number;
        email: string;
    };
}
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    getProfile(req: RequestWithUser): {
        sub: number;
        email: string;
    };
    findOneById(id: number): Promise<Omit<{
        id: number;
        name: string;
        dateBirth: string;
        email: string;
        password: string;
        role: import(".prisma/client").$Enums.Role;
        createdAt: Date;
        updatedAt: Date;
    }, "password">>;
    updateProfile(req: RequestWithUser, updateUserDto: UpdateUserDto): Promise<Omit<{
        id: number;
        name: string;
        dateBirth: string;
        email: string;
        password: string;
        role: import(".prisma/client").$Enums.Role;
        createdAt: Date;
        updatedAt: Date;
    }, "password">>;
    findAll(): Promise<Omit<{
        id: number;
        name: string;
        dateBirth: string;
        email: string;
        password: string;
        role: import(".prisma/client").$Enums.Role;
        createdAt: Date;
        updatedAt: Date;
    }, "password">[]>;
    create(createUserDto: CreateUserDto): Promise<{
        id: number;
        name: string;
        dateBirth: string;
        email: string;
        password: string;
        role: import(".prisma/client").$Enums.Role;
        createdAt: Date;
        updatedAt: Date;
    }>;
    update(id: number, adminUpdateUserDto: AdminUpdateUserDto, req: RequestWithUser): Promise<Omit<{
        id: number;
        name: string;
        dateBirth: string;
        email: string;
        password: string;
        role: import(".prisma/client").$Enums.Role;
        createdAt: Date;
        updatedAt: Date;
    }, "password">>;
    remove(id: number): Promise<{
        id: number;
        name: string;
        dateBirth: string;
        email: string;
        password: string;
        role: import(".prisma/client").$Enums.Role;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
export {};
