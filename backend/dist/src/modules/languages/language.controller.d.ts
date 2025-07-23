import { CreateLanguageDto } from './dtos/create-language.dto';
import { UpdateLanguageDto } from './dtos/update-language.dto';
import { LanguagesService } from './language.service';
export declare class LanguagesController {
    private languagesService;
    constructor(languagesService: LanguagesService);
    findAll(): Promise<{
        id: number;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        active: string;
        speakers: number;
    }[]>;
    find(id: string): Promise<{
        id: number;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        active: string;
        speakers: number;
    }>;
    create(data: CreateLanguageDto): Promise<{
        id: number;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        active: string;
        speakers: number;
    }>;
    patch(id: string, data: UpdateLanguageDto): Promise<{
        id: number;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        active: string;
        speakers: number;
    }>;
    update(id: string, data: UpdateLanguageDto): Promise<{
        id: number;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        active: string;
        speakers: number;
    }>;
    remove(id: string): Promise<{
        id: number;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        active: string;
        speakers: number;
    }>;
}
