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
exports.CulturalAspectsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let CulturalAspectsService = class CulturalAspectsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async get() {
        return this.prisma.culturalAspect.findMany({
            include: {
                people: true,
            },
        });
    }
    async find(args) {
        const aspect = await this.prisma.culturalAspect.findUnique({
            where: args.where,
            include: {
                people: true,
            },
        });
        if (!aspect) {
            throw new common_1.NotFoundException('Cultural Aspect not found');
        }
        return aspect;
    }
    async create(data) {
        const { peopleIds, ...rest } = data;
        return this.prisma.culturalAspect.create({
            data: {
                ...rest,
                people: peopleIds
                    ? {
                        connect: peopleIds.map((id) => ({ id })),
                    }
                    : undefined,
            },
            include: {
                people: true,
            },
        });
    }
    async update(id, data) {
        const { peopleIds, ...rest } = data;
        const existing = await this.prisma.culturalAspect.findUnique({
            where: { id },
        });
        if (!existing) {
            throw new common_1.NotFoundException('Cultural Aspect not found');
        }
        return this.prisma.culturalAspect.update({
            where: { id },
            data: {
                ...rest,
                people: peopleIds !== undefined
                    ? {
                        set: peopleIds.map((peopleId) => ({ id: peopleId })),
                    }
                    : undefined,
            },
            include: {
                people: true,
            },
        });
    }
    async delete(id) {
        const existing = await this.prisma.culturalAspect.findUnique({
            where: { id },
        });
        if (!existing) {
            throw new common_1.NotFoundException('Cultural Aspect not found');
        }
        return this.prisma.culturalAspect.delete({
            where: { id },
        });
    }
};
exports.CulturalAspectsService = CulturalAspectsService;
exports.CulturalAspectsService = CulturalAspectsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CulturalAspectsService);
//# sourceMappingURL=aspect.service.js.map