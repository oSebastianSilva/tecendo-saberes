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
exports.TerminologiesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let TerminologiesService = class TerminologiesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async get() {
        return this.prisma.terminology.findMany({
            include: {
                languages: true,
                people: true,
            },
        });
    }
    async find(args) {
        const terminology = await this.prisma.terminology.findUnique({
            where: args.where,
            include: {
                languages: true,
                people: true,
            },
        });
        if (!terminology) {
            throw new common_1.NotFoundException('Terminologia não encontrada.');
        }
        return terminology;
    }
    async create(data) {
        const { languageIds, peopleIds, ...rest } = data;
        return this.prisma.terminology.create({
            data: {
                ...rest,
                languages: languageIds
                    ? {
                        connect: languageIds.map((id) => ({ id })),
                    }
                    : undefined,
                people: peopleIds
                    ? {
                        connect: peopleIds.map((id) => ({ id })),
                    }
                    : undefined,
            },
            include: {
                languages: true,
                people: true,
            },
        });
    }
    async update(id, data) {
        const { languageIds, peopleIds, ...rest } = data;
        const existing = await this.prisma.terminology.findUnique({
            where: { id },
        });
        if (!existing) {
            throw new common_1.NotFoundException('Terminologia não encontrada.');
        }
        return this.prisma.terminology.update({
            where: { id },
            data: {
                ...rest,
                languages: languageIds !== undefined
                    ? {
                        set: languageIds.map((langId) => ({ id: langId })),
                    }
                    : undefined,
                people: peopleIds !== undefined
                    ? {
                        set: peopleIds.map((peopleId) => ({ id: peopleId })),
                    }
                    : undefined,
            },
            include: {
                languages: true,
                people: true,
            },
        });
    }
    async delete(id) {
        const existing = await this.prisma.terminology.findUnique({
            where: { id },
        });
        if (!existing) {
            throw new common_1.NotFoundException('Terminologia não encontrada.');
        }
        return this.prisma.terminology.delete({
            where: { id },
        });
    }
};
exports.TerminologiesService = TerminologiesService;
exports.TerminologiesService = TerminologiesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], TerminologiesService);
//# sourceMappingURL=terminologies.service.js.map