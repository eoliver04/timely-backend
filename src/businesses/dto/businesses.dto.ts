import { IsOptional, IsString } from "class-validator";

 
export class CreateBusinessDTO {
    @IsString()
    name?:string;

    @IsString()
    adress?:string;

    @IsOptional()
    @IsString()
    info?:string;

    @IsOptional()
    @IsString()
    phone?:string;

}