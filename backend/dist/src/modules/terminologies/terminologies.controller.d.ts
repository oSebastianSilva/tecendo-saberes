import { CreateTerminologyDto } from './dtos/create-terminology.dto';
import { UpdateTerminologyDto } from './dtos/update-terminology.dto';
import { TerminologiesService } from './terminologies.service';
export declare class TerminologiesController {
    private terminologiesService;
    constructor(terminologiesService: TerminologiesService);
    findAll(): Promise<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        term: string;
        definition: string;
        context: string;
    }[]>;
    find(id: string): Promise<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        term: string;
        definition: string;
        context: string;
    }>;
    create(data: CreateTerminologyDto): Promise<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        term: string;
        definition: string;
        context: string;
    }>;
    patch(id: string, data: UpdateTerminologyDto): Promise<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        term: string;
        definition: string;
        context: string;
    }>;
    update(id: string, data: UpdateTerminologyDto): Promise<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        term: string;
        definition: string;
        context: string;
    }>;
    remove(id: string): Promise<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        term: string;
        definition: string;
        context: string;
    }>;
}
