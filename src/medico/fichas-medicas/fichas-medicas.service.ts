/* eslint-disable prettier/prettier */
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateFichaMedicaDto } from './dto/create-ficha-medica.dto';
import { UpdateFichaMedicaDto } from './dto/update-ficha-medica.dto';
import { FichaMedica } from './entities/ficha-medica.entity';

@Injectable()
export class FichasMedicasService {
  constructor(
    @InjectRepository(FichaMedica)
    private readonly fichaRepo: Repository<FichaMedica>,
  ) {}

  async create(createFichaMedicaDto: CreateFichaMedicaDto) {
    // Verificar si ya existe ficha para ese paciente
    const existe = await this.fichaRepo.findOne({
      where: { pacienteId: createFichaMedicaDto.paciente_id },
    });

    if (existe) {
      throw new BadRequestException(
        'Este paciente ya tiene una ficha médica abierta.',
      );
    }

    try {
      const nuevaFicha = this.fichaRepo.create({
        pacienteId: createFichaMedicaDto.paciente_id,
        codigoFicha: createFichaMedicaDto.codigo_ficha,
        antecedentesGenerales: createFichaMedicaDto.antecedentes_generales,
      });
      return await this.fichaRepo.save(nuevaFicha);
    } catch (error) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      if (error.code === 'ER_DUP_ENTRY') {
        throw new BadRequestException('El código de ficha ya existe.');
      }
      throw error;
    }
  }

  async findAll() {
    return await this.fichaRepo.find({
      relations: ['paciente', 'paciente.persona'],
    });
  }

  // Buscar ficha por ID de PACIENTE (Muy útil para el frontend)
  async findByPaciente(pacienteId: number) {
    const ficha = await this.fichaRepo.findOne({
      where: { pacienteId },
      relations: ['paciente', 'paciente.persona'],
    });
    // Opcional: si no tiene ficha, devolvemos null o 404 según tu preferencia.
    // Aquí devuelvo null para que el front decida si mostrar botón "Crear Ficha"
    return ficha;
  }

  async findOne(id: number) {
    const ficha = await this.fichaRepo.findOne({
      where: { id },
      relations: ['paciente', 'paciente.persona'],
    });
    if (!ficha) throw new NotFoundException(`Ficha #${id} no encontrada`);
    return ficha;
  }

  async update(id: number, updateFichaMedicaDto: UpdateFichaMedicaDto) {
    const ficha = await this.findOne(id);
    this.fichaRepo.merge(ficha, {
      codigoFicha: updateFichaMedicaDto.codigo_ficha,
      antecedentesGenerales: updateFichaMedicaDto.antecedentes_generales,
    });
    return await this.fichaRepo.save(ficha);
  }

  async remove(id: number) {
    const ficha = await this.findOne(id);
    await this.fichaRepo.remove(ficha);
    return { message: `Ficha #${id} eliminada` };
  }
}
