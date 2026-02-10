/* eslint-disable prettier/prettier */
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePacienteDto } from './dto/create-paciente.dto';
import { UpdatePacienteDto } from './dto/update-paciente.dto';
import { Paciente } from './entities/paciente.entity';

@Injectable()
export class PacientesService {
  constructor(
    @InjectRepository(Paciente)
    private readonly pacienteRepo: Repository<Paciente>,
  ) {}

  async create(createPacienteDto: CreatePacienteDto) {
    try {
      const nuevoPaciente = this.pacienteRepo.create({
        personaId: createPacienteDto.persona_id,
        grupoSanguineo: createPacienteDto.grupo_sanguineo,
        // SOLUCIÓN: Usar undefined en lugar de null
        fechaNacimiento: createPacienteDto.fecha_nacimiento
          ? new Date(createPacienteDto.fecha_nacimiento)
          : undefined,
      });
      return await this.pacienteRepo.save(nuevoPaciente);
    } catch (error) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      if (error.code === 'ER_DUP_ENTRY') {
        throw new BadRequestException(
          'Esta persona ya está registrada como paciente.',
        );
      }
      throw error;
    }
  }

  async findAll() {
    return await this.pacienteRepo.find({
      relations: ['persona'], // Traemos los datos de la persona (Nombre, CI, etc.)
    });
  }

  async findOne(id: number) {
    const paciente = await this.pacienteRepo.findOne({
      where: { id },
      relations: ['persona'],
    });
    if (!paciente) {
      throw new NotFoundException(`Paciente #${id} no encontrado`);
    }
    return paciente;
  }

  async update(id: number, updatePacienteDto: UpdatePacienteDto) {
    const paciente = await this.findOne(id);

    if (updatePacienteDto.grupo_sanguineo)
      paciente.grupoSanguineo = updatePacienteDto.grupo_sanguineo;
    if (updatePacienteDto.fecha_nacimiento)
      paciente.fechaNacimiento = new Date(updatePacienteDto.fecha_nacimiento);

    // Nota: Generalmente no permitimos cambiar el persona_id de un paciente ya creado, por seguridad.

    return await this.pacienteRepo.save(paciente);
  }

  async remove(id: number) {
    const paciente = await this.findOne(id);
    await this.pacienteRepo.remove(paciente);
    return { message: `Paciente #${id} eliminado correctamente` };
  }
}
