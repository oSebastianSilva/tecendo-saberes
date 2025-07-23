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
exports.OriginalPeoplesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let OriginalPeoplesService = class OriginalPeoplesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async get() {
        return this.prisma.originalPeople.findMany({
            include: {
                culturalAspects: true,
                languages: true,
                regions: true,
                terminologies: true,
            },
        });
    }
    async find(args) {
        const people = await this.prisma.originalPeople.findUnique({
            where: args.where,
            include: {
                culturalAspects: true,
                languages: true,
                regions: true,
                terminologies: true,
            },
        });
        if (!people) {
            throw new common_1.NotFoundException('Original People not found');
        }
        return people;
    }
    async create(data) {
        const { aspectsIds, languagesIds, regionsIds, terminologiesIds, ...rest } = data;
        return this.prisma.originalPeople.create({
            data: {
                ...rest,
                culturalAspects: aspectsIds
                    ? {
                        connect: aspectsIds.map((id) => ({ id })),
                    }
                    : undefined,
                languages: languagesIds
                    ? {
                        connect: languagesIds.map((id) => ({ id })),
                    }
                    : undefined,
                regions: regionsIds
                    ? {
                        connect: regionsIds.map((id) => ({ id })),
                    }
                    : undefined,
                terminologies: terminologiesIds
                    ? {
                        connect: terminologiesIds.map((id) => ({ id })),
                    }
                    : undefined,
            },
            include: {
                culturalAspects: true,
                languages: true,
                regions: true,
                terminologies: true,
            },
        });
    }
    async update(id, data) {
        const { aspectsIds, languagesIds, regionsIds, terminologiesIds, ...rest } = data;
        const existing = await this.prisma.originalPeople.findUnique({
            where: { id },
        });
        if (!existing) {
            throw new common_1.NotFoundException('Original People not found');
        }
        return this.prisma.originalPeople.update({
            where: { id },
            data: {
                ...rest,
                culturalAspects: aspectsIds !== undefined
                    ? {
                        set: aspectsIds.map((aspectsId) => ({
                            id: aspectsId,
                        })),
                    }
                    : undefined,
                languages: languagesIds !== undefined
                    ? {
                        set: languagesIds.map((languagesId) => ({
                            id: languagesId,
                        })),
                    }
                    : undefined,
                regions: regionsIds !== undefined
                    ? {
                        set: regionsIds.map((regionsId) => ({
                            id: regionsId,
                        })),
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
                culturalAspects: true,
                languages: true,
                regions: true,
                terminologies: true,
            },
        });
    }
    async delete(id) {
        const existing = await this.prisma.originalPeople.findUnique({
            where: { id },
        });
        if (!existing) {
            throw new common_1.NotFoundException('Original People not found');
        }
        return this.prisma.originalPeople.delete({
            where: { id },
        });
    }
};
exports.OriginalPeoplesService = OriginalPeoplesService;
exports.OriginalPeoplesService = OriginalPeoplesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], OriginalPeoplesService);
//# sourceMappingURL=people.service.js.map