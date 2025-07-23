import { Injectable, NotFoundException } from '@nestjs/common';
import { Region } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateRegionDto } from './dtos/create-region.dto';
import { UpdateRegionDto } from './dtos/update-region.dto';

@Injectable()
export class RegionsService {
  constructor(private readonly prisma: PrismaService) {}

  async get(): Promise<Region[]> {
    return this.prisma.region.findMany({
      include: {
        people: true,
      },
    });
  }

  async find(args: { where: { id: number } }): Promise<Region> {
    const region = await this.prisma.region.findUnique({
      where: args.where,
      include: {
        people: true,
      },
    });
    if (!region) {
      throw new NotFoundException('Region not found');
    }
    return region;
  }

  async create(data: CreateRegionDto): Promise<Region> {
    const { peopleIds, ...rest } = data;
    return this.prisma.region.create({
      data: {
        ...rest,
        people: peopleIds
          ? {
              connect: peopleIds.map((id) => ({ id })),
            }
          : undefined,
      },
      include: {
        people: true,
      },
    });
  }

  async update(id: number, data: UpdateRegionDto): Promise<Region> {
    const { peopleIds, ...rest } = data;
    const existing = await this.prisma.region.findUnique({
      where: { id },
    });
    if (!existing) {
      throw new NotFoundException('Region not found');
    }

    return this.prisma.region.update({
      where: { id },
      data: {
        ...rest,
        people:
          peopleIds !== undefined
            ? {
                set: peopleIds.map((peopleId) => ({ id: peopleId })),
              }
            : undefined,
      },
      include: {
        people: true,
      },
    });
  }

  async delete(id: number): Promise<Region> {
    const existing = await this.prisma.region.findUnique({
      where: { id },
    });
    if (!existing) {
      throw new NotFoundException('Region not found');
    }

    return this.prisma.region.delete({
      where: { id },
    });
  }
}
