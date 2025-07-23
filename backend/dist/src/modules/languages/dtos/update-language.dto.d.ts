import { CreateLanguageDto } from './create-language.dto';
declare const UpdateLanguageDto_base: import("@nestjs/mapped-types").MappedType<Partial<CreateLanguageDto>>;
export declare class UpdateLanguageDto extends UpdateLanguageDto_base {
    name?: string;
    active?: string;
    speakers?: number;
    peopleIds?: number[];
    terminologyIds?: number[];
}
export {};
