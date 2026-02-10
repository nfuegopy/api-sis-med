/* eslint-disable prettier/prettier */
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateEspecialidadDto } from './dto/create-especialidad.dto';
import { UpdateEspecialidadDto } from './dto/update-especialidad.dto';
import { Especialidad } from './entities/especialidad.entity';

@Injectable()
export class EspecialidadesService {
  constructor(
    @InjectRepository(Especialidad)
    private readonly especialidadRepo: Repository<Especialidad>,
  ) {}

  async create(createEspecialidadDto: CreateEspecialidadDto) {
    const nueva = this.especialidadRepo.create(createEspecialidadDto);
    return await this.especialidadRepo.save(nueva);
  }

  async findAll() {
    return await this.especialidadRepo.find();
  }

  async findOne(id: number) {
    const especialidad = await this.especialidadRepo.findOneBy({ id });
    if (!especialidad) {
      throw new NotFoundException(`Especialidad #${id} no encontrada`);
    }
    return especialidad;
  }

  async update(id: number, updateEspecialidadDto: UpdateEspecialidadDto) {
    const especialidad = await this.findOne(id);
    this.especialidadRepo.merge(especialidad, updateEspecialidadDto);
    return await this.especialidadRepo.save(especialidad);
  }

  async remove(id: number) {
    const especialidad = await this.findOne(id);
    await this.especialidadRepo.remove(especialidad);
    return { message: `Especialidad #${id} eliminada correctamente` };
  }
}
