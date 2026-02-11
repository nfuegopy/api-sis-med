/* eslint-disable prettier/prettier */
import { PartialType } from '@nestjs/mapped-types';
import { CreateFichaHistorialDto } from './create-ficha-historial.dto';

export class UpdateFichaHistorialDto extends PartialType(
  CreateFichaHistorialDto,
) {}
