import { Type } from 'class-transformer';
import {
  IsArray,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';

export class UpdateRegionDto {
  @IsString()
  name?: string;

  @IsString()
  description?: string;

  @IsString()
  @IsNotEmpty()
  state?: string;

  @IsString()
  @IsNotEmpty()
  municipalities?: string;

  @IsString()
  @IsOptional()
  biome?: string;

  @IsString()
  @IsOptional()
  geographicReference?: string;

  @IsOptional()
  @IsArray()
  @IsNumber({}, { each: true })
  @Type(() => Number)
  peopleIds?: number[];
}
