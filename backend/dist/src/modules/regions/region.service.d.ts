import { Region } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateRegionDto } from './dtos/create-region.dto';
import { UpdateRegionDto } from './dtos/update-region.dto';
export declare class RegionsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    get(): Promise<Region[]>;
    find(args: {
        where: {
            id: number;
        };
    }): Promise<Region>;
    create(data: CreateRegionDto): Promise<Region>;
    update(id: number, data: UpdateRegionDto): Promise<Region>;
    delete(id: number): Promise<Region>;
}
