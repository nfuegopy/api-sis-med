/* eslint-disable prettier/prettier */
import {
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsPositive,
  IsString,
} from 'class-validator';

export class CreateMedicoDto {
  @IsInt()
  @IsPositive()
  persona_id: number;

  @IsInt()
  @IsPositive()
  especialidad_id: number;

  @IsString()
  @IsNotEmpty()
  matricula_profesional: string;

  @IsBoolean()
  @IsOptional()
  activo?: boolean;
}
