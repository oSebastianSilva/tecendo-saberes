import { Language } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateLanguageDto } from './dtos/create-language.dto';
import { UpdateLanguageDto } from './dtos/update-language.dto';
export declare class LanguagesService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    get(): Promise<Language[]>;
    find(args: {
        where: {
            id: number;
        };
    }): Promise<Language>;
    create(data: CreateLanguageDto): Promise<Language>;
    update(id: number, data: UpdateLanguageDto): Promise<Language>;
    delete(id: number): Promise<Language>;
}
