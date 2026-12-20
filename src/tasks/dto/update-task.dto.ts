import { IsBoolean, IsIn, IsString, IsOptional } from "class-validator";

export class UpdateTaskDto {
    @IsOptional()
    @IsString()
    title?: string;
    @IsOptional()
    @IsString()
    description?: string;
    @IsOptional()
    @IsBoolean()
    isCompleted?: boolean; 
}

