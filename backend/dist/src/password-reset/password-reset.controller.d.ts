import { PasswordResetService } from './password-reset.service';
export declare class PasswordResetController {
    private readonly passwordResetService;
    constructor(passwordResetService: PasswordResetService);
    createRequest(email: string): Promise<{
        message: string;
    }>;
    findAllPending(): Promise<({
        user: {
            name: string;
            email: string;
        };
    } & {
        id: number;
        createdAt: Date;
        updatedAt: Date;
        userId: number;
        status: string;
    })[]>;
    completeRequest(id: number): Promise<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        userId: number;
        status: string;
    }>;
}
