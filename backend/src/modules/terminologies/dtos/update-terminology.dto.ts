import { PartialType } from '@nestjs/mapped-types';
import { Type } from 'class-transformer';
import { IsArray, IsNumber, IsOptional, IsString } from 'class-validator';
import { CreateTerminologyDto } from './create-terminology.dto';

export class UpdateTerminologyDto extends PartialType(CreateTerminologyDto) {
  @IsString()
  term?: string;

  @IsString()
  definition?: string;

  @IsString()
  context?: string;

  @IsOptional()
  @IsArray()
  @IsNumber({}, { each: true })
  @Type(() => Number)
  languageIds?: number[];

  @IsOptional()
  @IsArray()
  @IsNumber({}, { each: true })
  @Type(() => Number)
  peopleIds?: number[];
}
