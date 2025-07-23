import { CulturalAspect } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateAspectDto } from './dtos/create-aspect.dto';
import { UpdateAspectDto } from './dtos/update-aspect.dto';
export declare class CulturalAspectsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    get(): Promise<CulturalAspect[]>;
    find(args: {
        where: {
            id: number;
        };
    }): Promise<CulturalAspect>;
    create(data: CreateAspectDto): Promise<CulturalAspect>;
    update(id: number, data: UpdateAspectDto): Promise<CulturalAspect>;
    delete(id: number): Promise<CulturalAspect>;
}
