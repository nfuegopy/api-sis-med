/* eslint-disable prettier/prettier */
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThanOrEqual, MoreThanOrEqual } from 'typeorm'; // Se eliminó 'Between'
import { CreateCitaMedicaDto } from './dto/create-cita-medica.dto';
import { UpdateCitaMedicaDto } from './dto/update-cita-medica.dto';
import { CitaMedica } from './entities/cita-medica.entity';

@Injectable()
export class CitasMedicasService {
  constructor(
    @InjectRepository(CitaMedica)
    private readonly citaRepo: Repository<CitaMedica>,
  ) {}

  async create(dto: CreateCitaMedicaDto) {
    const inicio = new Date(dto.fecha_hora_inicio);
    const fin = new Date(dto.fecha_hora_fin);

    if (inicio >= fin) {
      throw new BadRequestException(
        'La fecha de fin debe ser posterior a la de inicio.',
      );
    }

    // Validación de solapamiento (Cruces de horario)
    const solapamiento = await this.citaRepo.findOne({
      where: {
        medicoId: dto.medico_id,
        fechaHoraInicio: LessThanOrEqual(fin), // Empieza antes de que termine la nueva
        fechaHoraFin: MoreThanOrEqual(inicio), // Termina después de que empiece la nueva
      },
    });

    // Validamos que no haya cruce y que la cita encontrada no esté cancelada
    // eslint-disable-next-line @typescript-eslint/no-unsafe-enum-comparison
    if (solapamiento && solapamiento.estado !== 'CANCELADA') {
      throw new BadRequestException(
        'El médico ya tiene una cita ocupada en ese horario.',
      );
    }

    const nuevaCita = this.citaRepo.create({
      medicoId: dto.medico_id,
      pacienteId: dto.paciente_id,
      fechaHoraInicio: inicio,
      fechaHoraFin: fin,
      motivoCita: dto.motivo_cita,
      estado: dto.estado,
    });

    return await this.citaRepo.save(nuevaCita);
  }

  async findAll() {
    return await this.citaRepo.find({
      relations: ['medico', 'medico.persona', 'paciente', 'paciente.persona'],
    });
  }

  // Buscar agenda de un médico
  async findByMedico(medicoId: number) {
    return await this.citaRepo.find({
      where: { medicoId },
      relations: ['paciente', 'paciente.persona'],
      order: { fechaHoraInicio: 'ASC' },
    });
  }

  async findOne(id: number) {
    const cita = await this.citaRepo.findOne({
      where: { id },
      relations: ['medico', 'paciente'],
    });
    if (!cita) throw new NotFoundException(`Cita #${id} no encontrada`);
    return cita;
  }

  async update(id: number, dto: UpdateCitaMedicaDto) {
    const cita = await this.findOne(id);
    this.citaRepo.merge(cita, {
      fechaHoraInicio: dto.fecha_hora_inicio
        ? new Date(dto.fecha_hora_inicio)
        : undefined,
      fechaHoraFin: dto.fecha_hora_fin
        ? new Date(dto.fecha_hora_fin)
        : undefined,
      estado: dto.estado,
      motivoCita: dto.motivo_cita,
    });
    return await this.citaRepo.save(cita);
  }

  async remove(id: number) {
    const cita = await this.findOne(id);
    await this.citaRepo.remove(cita);
    return { message: `Cita #${id} eliminada` };
  }
}
