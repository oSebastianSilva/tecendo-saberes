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
exports.LanguagesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let LanguagesService = class LanguagesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async get() {
        return this.prisma.language.findMany({
            include: {
                people: true,
                terminologies: true,
            },
        });
    }
    async find(args) {
        const language = await this.prisma.language.findUnique({
            where: args.where,
            include: {
                people: true,
                terminologies: true,
            },
        });
        if (!language) {
            throw new common_1.NotFoundException('Language not found');
        }
        return language;
    }
    async create(data) {
        const { peopleIds, terminologiesIds, ...rest } = data;
        return this.prisma.language.create({
            data: {
                ...rest,
                people: peopleIds
                    ? {
                        connect: peopleIds.map((id) => ({ id })),
                    }
                    : undefined,
                terminologies: terminologiesIds
                    ? {
                        connect: terminologiesIds.map((id) => ({ id })),
                    }
                    : undefined,
            },
            include: {
                people: true,
                terminologies: true,
            },
        });
    }
    async update(id, data) {
        const { peopleIds, terminologiesIds, ...rest } = data;
        const existing = await this.prisma.language.findUnique({
            where: { id },
        });
        if (!existing) {
            throw new common_1.NotFoundException('Language not found');
        }
        return this.prisma.language.update({
            where: { id },
            data: {
                ...rest,
                people: peopleIds !== undefined
                    ? {
                        set: peopleIds.map((peopleId) => ({ id: peopleId })),
                    }
                    : undefined,
                terminologies: terminologiesIds !== undefined
                    ? {
                        set: terminologiesIds.map((terminologiesId) => ({
                            id: terminologiesId,
                        })),
                    }
                    : undefined,
            },
            include: {
                people: true,
                terminologies: true,
            },
        });
    }
    async delete(id) {
        const existing = await this.prisma.language.findUnique({
            where: { id },
        });
        if (!existing) {
            throw new common_1.NotFoundException('Language not found');
        }
        return this.prisma.language.delete({
            where: { id },
        });
    }
};
exports.LanguagesService = LanguagesService;
exports.LanguagesService = LanguagesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], LanguagesService);
//# sourceMappingURL=language.service.js.map