import { Injectable, NotFoundException } from '@nestjs/common';
import { Terminology } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateTerminologyDto } from './dtos/create-terminology.dto';
import { UpdateTerminologyDto } from './dtos/update-terminology.dto';

@Injectable()
export class TerminologiesService {
  constructor(private readonly prisma: PrismaService) {}

  async get(): Promise<Terminology[]> {
    return this.prisma.terminology.findMany({
      include: {
        languages: true,
        people: true,
      },
    });
  }

  async find(args: { where: { id: number } }): Promise<Terminology> {
    const terminology = await this.prisma.terminology.findUnique({
      where: args.where,
      include: {
        languages: true,
        people: true,
      },
    });

    if (!terminology) {
      throw new NotFoundException('Terminologia não encontrada.');
    }
    return terminology;
  }

  async create(data: CreateTerminologyDto): Promise<Terminology> {
    const { languageIds, peopleIds, ...rest } = data;

    return this.prisma.terminology.create({
      data: {
        ...rest,
        languages: languageIds
          ? {
              connect: languageIds.map((id) => ({ id })),
            }
          : undefined,
        people: peopleIds
          ? {
              connect: peopleIds.map((id) => ({ id })),
            }
          : undefined,
      },
      include: {
        languages: true,
        people: true,
      },
    });
  }

  async update(id: number, data: UpdateTerminologyDto): Promise<Terminology> {
    const { languageIds, peopleIds, ...rest } = data;

    const existing = await this.prisma.terminology.findUnique({
      where: { id },
    });
    if (!existing) {
      throw new NotFoundException('Terminologia não encontrada.');
    }

    return this.prisma.terminology.update({
      where: { id },
      data: {
        ...rest,
        languages:
          languageIds !== undefined
            ? {
                set: languageIds.map((langId) => ({ id: langId })),
              }
            : undefined,
        people:
          peopleIds !== undefined
            ? {
                set: peopleIds.map((peopleId) => ({ id: peopleId })),
              }
            : undefined,
      },
      include: {
        languages: true,
        people: true,
      },
    });
  }

  async delete(id: number): Promise<Terminology> {
    const existing = await this.prisma.terminology.findUnique({
      where: { id },
    });
    if (!existing) {
      throw new NotFoundException('Terminologia não encontrada.');
    }

    return this.prisma.terminology.delete({
      where: { id },
    });
  }
}
