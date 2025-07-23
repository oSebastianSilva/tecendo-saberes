import { OriginalPeople } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreatePeopleDto } from './dtos/create-people.dto';
import { UpdatePeopleDto } from './dtos/update-people.dto';
export declare class OriginalPeoplesService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    get(): Promise<OriginalPeople[]>;
    find(args: {
        where: {
            id: number;
        };
    }): Promise<OriginalPeople>;
    create(data: CreatePeopleDto): Promise<OriginalPeople>;
    update(id: number, data: UpdatePeopleDto): Promise<OriginalPeople>;
    delete(id: number): Promise<OriginalPeople>;
}
