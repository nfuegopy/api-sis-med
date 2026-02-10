/* eslint-disable prettier/prettier */

import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateMedicoDto } from './dto/create-medico.dto';
import { UpdateMedicoDto } from './dto/update-medico.dto';
import { Medico } from './entities/medico.entity';

@Injectable()
export class MedicosService {
  constructor(
    @InjectRepository(Medico)
    private readonly medicoRepo: Repository<Medico>,
  ) {}

  async create(createMedicoDto: CreateMedicoDto) {
    try {
      const nuevoMedico = this.medicoRepo.create({
        personaId: createMedicoDto.persona_id,
        especialidadId: createMedicoDto.especialidad_id,
        matriculaProfesional: createMedicoDto.matricula_profesional,
        activo: createMedicoDto.activo ?? true,
      });
      return await this.medicoRepo.save(nuevoMedico);
    } catch (error) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      if (error.code === 'ER_DUP_ENTRY') {
        throw new BadRequestException(
          'Esta persona ya está registrada como médico.',
        );
      }
      throw error;
    }
  }

  async findAll() {
    return await this.medicoRepo.find({
      relations: ['persona', 'especialidad'], // ¡Magia! Trae los datos relacionados
    });
  }

  async findOne(id: number) {
    const medico = await this.medicoRepo.findOne({
      where: { id },
      relations: ['persona', 'especialidad'],
    });
    if (!medico) {
      throw new NotFoundException(`Médico #${id} no encontrado`);
    }
    return medico;
  }

  async update(id: number, updateMedicoDto: UpdateMedicoDto) {
    const medico = await this.findOne(id);

    // Mapeo manual simple para update
    if (updateMedicoDto.persona_id)
      medico.personaId = updateMedicoDto.persona_id;
    if (updateMedicoDto.especialidad_id)
      medico.especialidadId = updateMedicoDto.especialidad_id;
    if (updateMedicoDto.matricula_profesional)
      medico.matriculaProfesional = updateMedicoDto.matricula_profesional;
    if (updateMedicoDto.activo !== undefined)
      medico.activo = updateMedicoDto.activo;

    return await this.medicoRepo.save(medico);
  }

  async remove(id: number) {
    const medico = await this.findOne(id);
    await this.medicoRepo.remove(medico);
    return { message: `Médico #${id} eliminado correctamente` };
  }
}
