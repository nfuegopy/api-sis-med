/* eslint-disable prettier/prettier */
import { PartialType } from '@nestjs/mapped-types';
import { CreatePacienteAsignadoDto } from './create-paciente-asignado.dto';

export class UpdatePacienteAsignadoDto extends PartialType(
  CreatePacienteAsignadoDto,
) {}
