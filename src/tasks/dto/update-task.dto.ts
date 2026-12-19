import { IsBoolean, IsIn, IsString } from "class-validator";
import { IsOptional } from "class-validator/types/decorator/common/IsOptional.js";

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

