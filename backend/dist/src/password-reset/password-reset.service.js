"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PasswordResetService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const users_service_1 = require("../users/users.service");
let PasswordResetService = class PasswordResetService {
    prisma;
    usersService;
    constructor(prisma, usersService) {
        this.prisma = prisma;
        this.usersService = usersService;
    }
    async createRequest(email) {
        const user = await this.usersService.findByEmailWithPassword(email);
        if (!user) {
            return {
                message: 'Se um usuário com este email existir, uma notificação foi enviada ao administrador.',
            };
        }
        await this.prisma.passwordResetRequest.create({
            data: {
                userId: user.id,
                status: 'PENDENTE',
            },
        });
        return {
            message: 'Uma notificação foi enviada ao administrador para análise.',
        };
    }
    async findAllPending() {
        return await this.prisma.passwordResetRequest.findMany({
            where: { status: 'PENDENTE' },
            include: { user: { select: { name: true, email: true } } },
            orderBy: { createdAt: 'desc' },
        });
    }
    async completeRequest(id) {
        return this.prisma.passwordResetRequest.update({
            where: { id },
            data: { status: 'CONCLUIDO' },
        });
    }
};
exports.PasswordResetService = PasswordResetService;
exports.PasswordResetService = PasswordResetService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        users_service_1.UsersService])
], PasswordResetService);
//# sourceMappingURL=password-reset.service.js.map