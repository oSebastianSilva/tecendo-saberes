import { Injectable, NotFoundException } from '@nestjs/common';
import { Language } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateLanguageDto } from './dtos/create-language.dto';
import { UpdateLanguageDto } from './dtos/update-language.dto';

@Injectable()
export class LanguagesService {
  constructor(private readonly prisma: PrismaService) {}

  async get(): Promise<Language[]> {
    return this.prisma.language.findMany({
      include: {
        people: true,
        terminologies: true,
      },
    });
  }

  async find(args: { where: { id: number } }): Promise<Language> {
    const language = await this.prisma.language.findUnique({
      where: args.where,
      include: {
        people: true,
        terminologies: true,
      },
    });
    if (!language) {
      throw new NotFoundException('Language not found');
    }
    return language;
  }

  async create(data: CreateLanguageDto): Promise<Language> {
    const { peopleIds, terminologiesIds, ...rest } = data;
    return this.prisma.language.create({
      data: {
        ...rest,
        people: peopleIds
          ? {
              connect: peopleIds.map((id) => ({ id })),
            }
          : undefined,
        terminologies: terminologiesIds
          ? {
              connect: terminologiesIds.map((id) => ({ id })),
            }
          : undefined,
      },
      include: {
        people: true,
        terminologies: true,
      },
    });
  }

  async update(id: number, data: UpdateLanguageDto): Promise<Language> {
    const { peopleIds, terminologiesIds, ...rest } = data;

    const existing = await this.prisma.language.findUnique({
      where: { id },
    });
    if (!existing) {
      throw new NotFoundException('Language not found');
    }

    return this.prisma.language.update({
      where: { id },
      data: {
        ...rest,
        people:
          peopleIds !== undefined
            ? {
                set: peopleIds.map((peopleId) => ({ id: peopleId })),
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
        people: true,
        terminologies: true,
      },
    });
  }

  async delete(id: number): Promise<Language> {
    const existing = await this.prisma.language.findUnique({
      where: { id },
    });
    if (!existing) {
      throw new NotFoundException('Language not found');
    }

    return this.prisma.language.delete({
      where: { id },
    });
  }
}
