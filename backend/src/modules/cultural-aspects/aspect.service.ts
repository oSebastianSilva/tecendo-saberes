import { Injectable, NotFoundException } from '@nestjs/common';
import { CulturalAspect } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateAspectDto } from './dtos/create-aspect.dto';
import { UpdateAspectDto } from './dtos/update-aspect.dto';

@Injectable()
export class CulturalAspectsService {
  constructor(private readonly prisma: PrismaService) {}

  async get(): Promise<CulturalAspect[]> {
    return this.prisma.culturalAspect.findMany({
      include: {
        people: true,
      },
    });
  }

  async find(args: { where: { id: number } }): Promise<CulturalAspect> {
    const aspect = await this.prisma.culturalAspect.findUnique({
      where: args.where,
      include: {
        people: true,
      },
    });
    if (!aspect) {
      throw new NotFoundException('Cultural Aspect not found');
    }
    return aspect;
  }

  async create(data: CreateAspectDto): Promise<CulturalAspect> {
    const { peopleIds, ...rest } = data;
    return this.prisma.culturalAspect.create({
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

  async update(id: number, data: UpdateAspectDto): Promise<CulturalAspect> {
    const { peopleIds, ...rest } = data;
    const existing = await this.prisma.culturalAspect.findUnique({
      where: { id },
    });
    if (!existing) {
      throw new NotFoundException('Cultural Aspect not found');
    }

    return this.prisma.culturalAspect.update({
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

  async delete(id: number): Promise<CulturalAspect> {
    const existing = await this.prisma.culturalAspect.findUnique({
      where: { id },
    });
    if (!existing) {
      throw new NotFoundException('Cultural Aspect not found');
    }

    return this.prisma.culturalAspect.delete({
      where: { id },
    });
  }
}
