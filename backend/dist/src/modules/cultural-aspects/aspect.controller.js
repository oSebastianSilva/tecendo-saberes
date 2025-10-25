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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CulturalAspectsController = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const jwt_auth_guard_1 = require("../../auth/jwt-auth.guard");
const roles_decorator_1 = require("../../auth/roles.decorator");
const roles_guard_1 = require("../../auth/roles.guard");
const aspect_service_1 = require("./aspect.service");
const create_aspect_dto_1 = require("./dtos/create-aspect.dto");
const update_aspect_dto_1 = require("./dtos/update-aspect.dto");
let CulturalAspectsController = class CulturalAspectsController {
    culturalAspectsService;
    constructor(culturalAspectsService) {
        this.culturalAspectsService = culturalAspectsService;
    }
    async findAll() {
        return await this.culturalAspectsService.get();
    }
    async find(id) {
        const numericId = parseInt(id, 10);
        if (isNaN(numericId)) {
            throw new common_1.BadRequestException('Invalid ID');
        }
        const aspect = await this.culturalAspectsService.find({
            where: { id: numericId },
        });
        return aspect;
    }
    async create(data) {
        return await this.culturalAspectsService.create(data);
    }
    async patch(id, data) {
        const numericId = parseInt(id, 10);
        if (isNaN(numericId)) {
            throw new common_1.BadRequestException('ID inválido');
        }
        return await this.culturalAspectsService.update(numericId, data);
    }
    async update(id, data) {
        const numericId = parseInt(id, 10);
        if (isNaN(numericId)) {
            throw new common_1.BadRequestException('Invalid ID');
        }
        return await this.culturalAspectsService.update(numericId, data);
    }
    async remove(id) {
        const numericId = parseInt(id, 10);
        if (isNaN(numericId)) {
            throw new common_1.BadRequestException('Invalid ID');
        }
        return await this.culturalAspectsService.delete(numericId);
    }
};
exports.CulturalAspectsController = CulturalAspectsController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], CulturalAspectsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CulturalAspectsController.prototype, "find", null);
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(client_1.Role.ADMIN),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_aspect_dto_1.CreateAspectDto]),
    __metadata("design:returntype", Promise)
], CulturalAspectsController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(client_1.Role.ADMIN),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_aspect_dto_1.UpdateAspectDto]),
    __metadata("design:returntype", Promise)
], CulturalAspectsController.prototype, "patch", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(client_1.Role.ADMIN),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_aspect_dto_1.UpdateAspectDto]),
    __metadata("design:returntype", Promise)
], CulturalAspectsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(client_1.Role.ADMIN),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CulturalAspectsController.prototype, "remove", null);
exports.CulturalAspectsController = CulturalAspectsController = __decorate([
    (0, common_1.Controller)('cultural-aspects'),
    __metadata("design:paramtypes", [aspect_service_1.CulturalAspectsService])
], CulturalAspectsController);
//# sourceMappingURL=aspect.controller.js.map