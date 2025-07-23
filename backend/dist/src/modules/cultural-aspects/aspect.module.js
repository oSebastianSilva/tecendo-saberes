"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CulturalAspectsModule = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
const aspect_controller_1 = require("./aspect.controller");
const aspect_service_1 = require("./aspect.service");
let CulturalAspectsModule = class CulturalAspectsModule {
};
exports.CulturalAspectsModule = CulturalAspectsModule;
exports.CulturalAspectsModule = CulturalAspectsModule = __decorate([
    (0, common_1.Module)({
        imports: [],
        providers: [aspect_service_1.CulturalAspectsService, prisma_service_1.PrismaService],
        controllers: [aspect_controller_1.CulturalAspectsController],
    })
], CulturalAspectsModule);
//# sourceMappingURL=aspect.module.js.map