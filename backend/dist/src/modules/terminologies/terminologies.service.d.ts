import { Terminology } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateTerminologyDto } from './dtos/create-terminology.dto';
import { UpdateTerminologyDto } from './dtos/update-terminology.dto';
export declare class TerminologiesService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    get(): Promise<Terminology[]>;
    find(args: {
        where: {
            id: number;
        };
    }): Promise<Terminology>;
    create(data: CreateTerminologyDto): Promise<Terminology>;
    update(id: number, data: UpdateTerminologyDto): Promise<Terminology>;
    delete(id: number): Promise<Terminology>;
}
