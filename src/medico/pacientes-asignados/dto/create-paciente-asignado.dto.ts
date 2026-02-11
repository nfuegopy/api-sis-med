/* eslint-disable prettier/prettier */

import { IsBoolean, IsInt, IsOptional, IsPositive } from 'class-validator';

export class CreatePacienteAsignadoDto {
  @IsInt()
  @IsPositive()
  medico_id: number;

  @IsInt()
  @IsPositive()
  paciente_id: number;

  @IsBoolean()
  @IsOptional()
  activo?: boolean;
}
