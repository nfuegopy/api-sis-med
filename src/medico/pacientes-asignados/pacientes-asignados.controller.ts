/* eslint-disable prettier/prettier */
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { PacientesAsignadosService } from './pacientes-asignados.service';
import { CreatePacienteAsignadoDto } from './dto/create-paciente-asignado.dto';
import { UpdatePacienteAsignadoDto } from './dto/update-paciente-asignado.dto';

@Controller('pacientes-asignados')
export class PacientesAsignadosController {
  constructor(private readonly service: PacientesAsignadosService) {}

  @Post()
  create(@Body() dto: CreatePacienteAsignadoDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  // Endpoint especial: Traer pacientes de un doctor X
  @Get('medico/:medicoId')
  findByMedico(@Param('medicoId') medicoId: string) {
    return this.service.findByMedico(+medicoId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdatePacienteAsignadoDto) {
    return this.service.update(+id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(+id);
  }
}
