/* eslint-disable prettier/prettier */
import {
  IsDateString,
  IsEnum,
  IsInt,
  IsOptional,
  IsPositive,
  IsString,
} from 'class-validator';
import { EstadoCita } from '../entities/cita-medica.entity';

export class CreateCitaMedicaDto {
  @IsInt()
  @IsPositive()
  medico_id: number;

  @IsInt()
  @IsPositive()
  paciente_id: number;

  @IsDateString() // Formato ISO 8601 (YYYY-MM-DDTHH:mm:ss)
  fecha_hora_inicio: string;

  @IsDateString()
  fecha_hora_fin: string;

  @IsString()
  @IsOptional()
  motivo_cita?: string;

  @IsEnum(EstadoCita)
  @IsOptional()
  estado?: EstadoCita;
}
