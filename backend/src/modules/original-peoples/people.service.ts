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
    const { aspectsIds, languagesIds, regionsIds, terminologiesIds, ...rest } =
      data;
    return this.prisma.originalPeople.create({
      data: {
        ...rest,
        culturalAspects: aspectsIds
          ? {
              connect: aspectsIds.map((id) => ({ id })),
            }
          : undefined,

        languages: languagesIds
          ? {
              connect: languagesIds.map((id) => ({ id })),
            }
          : undefined,

        regions: regionsIds
          ? {
              connect: regionsIds.map((id) => ({ id })),
            }
          : undefined,

        terminologies: terminologiesIds
          ? {
              connect: terminologiesIds.map((id) => ({ id })),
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
    const { aspectsIds, languagesIds, regionsIds, terminologiesIds, ...rest } =
      data;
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
          aspectsIds !== undefined
            ? {
                set: aspectsIds.map((aspectsId) => ({
                  id: aspectsId,
                })),
              }
            : undefined,

        languages:
          languagesIds !== undefined
            ? {
                set: languagesIds.map((languagesId) => ({
                  id: languagesId,
                })),
              }
            : undefined,

        regions:
          regionsIds !== undefined
            ? {
                set: regionsIds.map((regionsId) => ({
                  id: regionsId,
                })),
              }
            : undefined,

        terminologies:
          terminologiesIds !== undefined
            ? {
                set: terminologiesIds.map((terminologiesId) => ({
                  id: terminologiesId,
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
