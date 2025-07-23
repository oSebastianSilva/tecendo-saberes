import { Module } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { TerminologiesController } from './terminologies.controller';
import { TerminologiesService } from './terminologies.service';

@Module({
  imports: [],
  providers: [TerminologiesService, PrismaService],
  controllers: [TerminologiesController],
})
export class TerminologiesModule {}
