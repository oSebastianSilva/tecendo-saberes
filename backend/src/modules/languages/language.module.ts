import { Module } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { LanguagesController } from './language.controller';
import { LanguagesService } from './language.service';

@Module({
  imports: [],
  providers: [LanguagesService, PrismaService],
  controllers: [LanguagesController],
})
export class LanguagesModule {}
