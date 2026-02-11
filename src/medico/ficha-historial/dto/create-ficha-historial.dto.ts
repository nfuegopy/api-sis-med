/* eslint-disable prettier/prettier */
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsPositive,
  IsString,
} from 'class-validator';

export class CreateFichaHistorialDto {
  @IsInt()
  @IsPositive()
  ficha_medica_id: number;

  @IsInt()
  @IsPositive()
  medico_id: number;

  @IsString()
  @IsNotEmpty()
  motivo_consulta: string;

  @IsString()
  @IsNotEmpty()
  diagnostico: string;

  @IsString()
  @IsOptional()
  tratamiento_receta?: string;

  @IsString()
  @IsOptional()
  notas_privadas?: string;
}
