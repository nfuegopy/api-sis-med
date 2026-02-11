/* eslint-disable prettier/prettier */
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePacienteAsignadoDto } from './dto/create-paciente-asignado.dto';
import { UpdatePacienteAsignadoDto } from './dto/update-paciente-asignado.dto';
import { PacienteAsignado } from './entities/paciente-asignado.entity';

@Injectable()
export class PacientesAsignadosService {
  constructor(
    @InjectRepository(PacienteAsignado)
    private readonly repo: Repository<PacienteAsignado>,
  ) {}

  async create(dto: CreatePacienteAsignadoDto) {
    // 1. Verificar si ya existe la relación
    const existe = await this.repo.findOne({
      where: { medicoId: dto.medico_id, pacienteId: dto.paciente_id },
    });

    if (existe) {
      // Si ya existe pero estaba inactivo, lo reactivamos
      if (!existe.activo) {
        existe.activo = true;
        return await this.repo.save(existe);
      }
      throw new BadRequestException(
        'Este paciente ya está asignado a este médico.',
      );
    }

    // 2. Crear nueva asignación
    const asignacion = this.repo.create({
      medicoId: dto.medico_id,
      pacienteId: dto.paciente_id,
      activo: dto.activo ?? true,
    });

    return await this.repo.save(asignacion);
  }

  // LISTAR TODOS (Solo para Admin)
  async findAll() {
    return await this.repo.find({
      relations: ['medico', 'paciente', 'paciente.persona'],
    });
  }

  // CLAVE: Listar los pacientes DE UN MÉDICO ESPECÍFICO
  async findByMedico(medicoId: number) {
    return await this.repo.find({
      where: { medicoId, activo: true },
      relations: ['paciente', 'paciente.persona'], // Traemos datos del paciente y su nombre
    });
  }

  async findOne(id: number) {
    const asignacion = await this.repo.findOneBy({ id });
    if (!asignacion)
      throw new NotFoundException(`Asignación #${id} no encontrada`);
    return asignacion;
  }

  async update(id: number, dto: UpdatePacienteAsignadoDto) {
    const asignacion = await this.findOne(id);
    if (dto.activo !== undefined) asignacion.activo = dto.activo;
    return await this.repo.save(asignacion);
  }

  async remove(id: number) {
    const asignacion = await this.findOne(id);
    // Eliminación lógica: solo desactivamos
    asignacion.activo = false;
    return await this.repo.save(asignacion);
  }
}
