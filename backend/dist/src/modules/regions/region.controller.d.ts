import { CreateRegionDto } from './dtos/create-region.dto';
import { UpdateRegionDto } from './dtos/update-region.dto';
import { RegionsService } from './region.service';
export declare class RegionsController {
    private regionsService;
    constructor(regionsService: RegionsService);
    findAll(): Promise<{
        id: number;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        description: string;
        state: string;
        municipalities: string;
        geographicReference: string | null;
        biome: string | null;
    }[]>;
    find(id: string): Promise<{
        id: number;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        description: string;
        state: string;
        municipalities: string;
        geographicReference: string | null;
        biome: string | null;
    }>;
    create(data: CreateRegionDto): Promise<{
        id: number;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        description: string;
        state: string;
        municipalities: string;
        geographicReference: string | null;
        biome: string | null;
    }>;
    patch(id: string, data: UpdateRegionDto): Promise<{
        id: number;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        description: string;
        state: string;
        municipalities: string;
        geographicReference: string | null;
        biome: string | null;
    }>;
    update(id: string, data: UpdateRegionDto): Promise<{
        id: number;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        description: string;
        state: string;
        municipalities: string;
        geographicReference: string | null;
        biome: string | null;
    }>;
    remove(id: string): Promise<{
        id: number;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        description: string;
        state: string;
        municipalities: string;
        geographicReference: string | null;
        biome: string | null;
    }>;
}
