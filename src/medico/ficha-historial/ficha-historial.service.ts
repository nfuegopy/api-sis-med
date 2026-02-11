/* eslint-disable prettier/prettier */
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateFichaHistorialDto } from './dto/create-ficha-historial.dto';
import { UpdateFichaHistorialDto } from './dto/update-ficha-historial.dto';
import { FichaHistorial } from './entities/ficha-historial.entity';

@Injectable()
export class FichaHistorialService {
  constructor(
    @InjectRepository(FichaHistorial)
    private readonly historialRepo: Repository<FichaHistorial>,
  ) {}

  async create(dto: CreateFichaHistorialDto) {
    const nuevoHistorial = this.historialRepo.create({
      fichaMedicaId: dto.ficha_medica_id,
      medicoId: dto.medico_id,
      motivoConsulta: dto.motivo_consulta,
      diagnostico: dto.diagnostico,
      tratamientoReceta: dto.tratamiento_receta,
      notasPrivadas: dto.notas_privadas,
    });
    return await this.historialRepo.save(nuevoHistorial);
  }

  async findAll() {
    return await this.historialRepo.find({
      relations: ['medico', 'medico.persona', 'fichaMedica'],
    });
  }

  // MÉTODO CLAVE: Ver todo el historial de una ficha específica
  async findByFicha(fichaMedicaId: number) {
    return await this.historialRepo.find({
      where: { fichaMedicaId },
      relations: ['medico', 'medico.persona'], // Para saber qué doctor lo atendió
      order: { fechaConsulta: 'DESC' }, // Lo más nuevo primero
    });
  }

  async findOne(id: number) {
    const registro = await this.historialRepo.findOne({
      where: { id },
      relations: ['medico', 'medico.persona', 'fichaMedica'],
    });
    if (!registro)
      throw new NotFoundException(`Registro historial #${id} no encontrado`);
    return registro;
  }

  async update(id: number, dto: UpdateFichaHistorialDto) {
    const registro = await this.findOne(id);
    this.historialRepo.merge(registro, {
      motivoConsulta: dto.motivo_consulta,
      diagnostico: dto.diagnostico,
      tratamientoReceta: dto.tratamiento_receta,
      notasPrivadas: dto.notas_privadas,
    });
    return await this.historialRepo.save(registro);
  }

  async remove(id: number) {
    const registro = await this.findOne(id);
    await this.historialRepo.remove(registro);
    return { message: `Registro historial #${id} eliminado` };
  }
}
