import { Module } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { RegionsController } from './region.controller';
import { RegionsService } from './region.service';

@Module({
  imports: [],
  providers: [RegionsService, PrismaService],
  controllers: [RegionsController],
})
export class RegionsModule {}
