/* eslint-disable prettier/prettier */
import { PartialType } from '@nestjs/mapped-types';
import { CreateFichaMedicaDto } from './create-ficha-medica.dto';

export class UpdateFichaMedicaDto extends PartialType(CreateFichaMedicaDto) {}
