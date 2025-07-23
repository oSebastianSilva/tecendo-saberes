import { CreatePeopleDto } from './dtos/create-people.dto';
import { UpdatePeopleDto } from './dtos/update-people.dto';
import { OriginalPeoplesService } from './people.service';
export declare class OriginalPeoplesController {
    private originalPeoplesService;
    constructor(originalPeoplesService: OriginalPeoplesService);
    findAll(): Promise<{
        id: number;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        description: string;
        estimatedPopulation: number;
    }[]>;
    find(id: string): Promise<{
        id: number;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        description: string;
        estimatedPopulation: number;
    }>;
    create(data: CreatePeopleDto): Promise<{
        id: number;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        description: string;
        estimatedPopulation: number;
    }>;
    patch(id: string, data: UpdatePeopleDto): Promise<{
        id: number;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        description: string;
        estimatedPopulation: number;
    }>;
    update(id: string, data: UpdatePeopleDto): Promise<{
        id: number;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        description: string;
        estimatedPopulation: number;
    }>;
    remove(id: string): Promise<{
        id: number;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        description: string;
        estimatedPopulation: number;
    }>;
}
