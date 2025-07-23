import { Module } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { OriginalPeoplesController } from './people.controller';
import { OriginalPeoplesService } from './people.service';

@Module({
  imports: [],
  providers: [OriginalPeoplesService, PrismaService],
  controllers: [OriginalPeoplesController],
})
export class OriginalPeoplesModule {}
