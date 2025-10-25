import { Prisma } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';
import { UsersService } from 'src/users/users.service';
type PendingRequestWithUser = Prisma.PasswordResetRequestGetPayload<{
    include: {
        user: {
            select: {
                name: true;
                email: true;
            };
        };
    };
}>;
export declare class PasswordResetService {
    private prisma;
    private usersService;
    constructor(prisma: PrismaService, usersService: UsersService);
    createRequest(email: string): Promise<{
        message: string;
    }>;
    findAllPending(): Promise<PendingRequestWithUser[]>;
    completeRequest(id: number): Promise<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        userId: number;
        status: string;
    }>;
}
export {};
