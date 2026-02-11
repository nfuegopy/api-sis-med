/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PacientesAsignadosService } from './pacientes-asignados.service';
import { PacientesAsignadosController } from './pacientes-asignados.controller';
import { PacienteAsignado } from './entities/paciente-asignado.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PacienteAsignado])],
  controllers: [PacientesAsignadosController],
  providers: [PacientesAsignadosService],
})
export class PacientesAsignadosModule {}
