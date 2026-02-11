/* eslint-disable prettier/prettier */
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsPositive,
  IsString,
} from 'class-validator';

export class CreateFichaMedicaDto {
  @IsInt()
  @IsPositive()
  paciente_id: number;

  @IsString()
  @IsNotEmpty()
  codigo_ficha: string;

  @IsString()
  @IsOptional()
  antecedentes_generales?: string;
}
