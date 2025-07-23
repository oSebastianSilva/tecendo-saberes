import { CreateTerminologyDto } from './create-terminology.dto';
declare const UpdateTerminologyDto_base: import("@nestjs/mapped-types").MappedType<Partial<CreateTerminologyDto>>;
export declare class UpdateTerminologyDto extends UpdateTerminologyDto_base {
    term?: string;
    definition?: string;
    context?: string;
    languageIds?: number[];
    peopleIds?: number[];
}
export {};
