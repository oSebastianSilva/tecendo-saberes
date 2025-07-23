import { Module } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CulturalAspectsController } from './aspect.controller';
import { CulturalAspectsService } from './aspect.service';

@Module({
  imports: [],
  providers: [CulturalAspectsService, PrismaService],
  controllers: [CulturalAspectsController],
})
export class CulturalAspectsModule {}
