/* eslint-disable prettier/prettier */
import {
  IsDateString,
  IsInt,
  IsOptional,
  IsPositive,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreatePacienteDto {
  @IsInt()
  @IsPositive()
  persona_id: number;

  @IsString()
  @IsOptional()
  @MaxLength(10)
  grupo_sanguineo?: string;

  @IsDateString() // Valida formato YYYY-MM-DD
  @IsOptional()
  fecha_nacimiento?: string;
}
