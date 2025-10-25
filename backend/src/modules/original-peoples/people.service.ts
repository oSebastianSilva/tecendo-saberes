import { Injectable, NotFoundException } from '@nestjs/common';
import { OriginalPeople } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreatePeopleDto } from './dtos/create-people.dto';
import { UpdatePeopleDto } from './dtos/update-people.dto';

@Injectable()
export class OriginalPeoplesService {
  constructor(private readonly prisma: PrismaService) {}

  async get(): Promise<OriginalPeople[]> {
    return this.prisma.originalPeople.findMany({
      include: {
        culturalAspects: true,
        languages: true,
        regions: true,
        terminologies: true,
      },
    });
  }

  async find(args: { where: { id: number } }): Promise<OriginalPeople> {
    const people = await this.prisma.originalPeople.findUnique({
      where: args.where,
      include: {
        culturalAspects: true,
        languages: true,
        regions: true,
        terminologies: true,
      },
    });
    if (!people) {
      throw new NotFoundException('Original People not found');
    }
    return people;
  }

  async create(data: CreatePeopleDto): Promise<OriginalPeople> {
    const { aspectIds, languageIds, regionIds, terminologyIds, ...rest } = data;
    return this.prisma.originalPeople.create({
      data: {
        ...rest,
        culturalAspects: aspectIds
          ? {
              connect: aspectIds.map((id) => ({ id })),
            }
          : undefined,

        languages: languageIds
          ? {
              connect: languageIds.map((id) => ({ id })),
            }
          : undefined,

        regions: regionIds
          ? {
              connect: regionIds.map((id) => ({ id })),
            }
          : undefined,

        terminologies: terminologyIds
          ? {
              connect: terminologyIds.map((id) => ({ id })),
            }
          : undefined,
      },
      include: {
        culturalAspects: true,
        languages: true,
        regions: true,
        terminologies: true,
      },
    });
  }

  async update(id: number, data: UpdatePeopleDto): Promise<OriginalPeople> {
    const { aspectIds, languageIds, regionIds, terminologyIds, ...rest } = data;
    const existing = await this.prisma.originalPeople.findUnique({
      where: { id },
    });
    if (!existing) {
      throw new NotFoundException('Original People not found');
    }

    return this.prisma.originalPeople.update({
      where: { id },
      data: {
        ...rest,
        culturalAspects:
          aspectIds !== undefined
            ? {
                set: aspectIds.map((aspectId) => ({
                  id: aspectId,
                })),
              }
            : undefined,

        languages:
          languageIds !== undefined
            ? {
                set: languageIds.map((languageId) => ({
                  id: languageId,
                })),
              }
            : undefined,

        regions:
          regionIds !== undefined
            ? {
                set: regionIds.map((regionId) => ({
                  id: regionId,
                })),
              }
            : undefined,

        terminologies:
          terminologyIds !== undefined
            ? {
                set: terminologyIds.map((terminologyId) => ({
                  id: terminologyId,
                })),
              }
            : undefined,
      },
      include: {
        culturalAspects: true,
        languages: true,
        regions: true,
        terminologies: true,
      },
    });
  }

  async delete(id: number): Promise<OriginalPeople> {
    const existing = await this.prisma.originalPeople.findUnique({
      where: { id },
    });
    if (!existing) {
      throw new NotFoundException('Original People not found');
    }

    return this.prisma.originalPeople.delete({
      where: { id },
    });
  }
}
