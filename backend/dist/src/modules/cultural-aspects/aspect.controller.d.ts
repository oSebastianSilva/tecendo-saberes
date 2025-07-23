import { CulturalAspectsService } from './aspect.service';
import { CreateAspectDto } from './dtos/create-aspect.dto';
import { UpdateAspectDto } from './dtos/update-aspect.dto';
export declare class CulturalAspectsController {
    private culturalAspectsService;
    constructor(culturalAspectsService: CulturalAspectsService);
    findAll(): Promise<{
        id: number;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        description: string;
    }[]>;
    find(id: string): Promise<{
        id: number;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        description: string;
    }>;
    create(data: CreateAspectDto): Promise<{
        id: number;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        description: string;
    }>;
    patch(id: string, data: UpdateAspectDto): Promise<{
        id: number;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        description: string;
    }>;
    update(id: string, data: UpdateAspectDto): Promise<{
        id: number;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        description: string;
    }>;
    remove(id: string): Promise<{
        id: number;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        description: string;
    }>;
}
