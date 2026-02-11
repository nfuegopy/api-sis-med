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
import { FichasMedicasService } from './fichas-medicas.service';
import { CreateFichaMedicaDto } from './dto/create-ficha-medica.dto';
import { UpdateFichaMedicaDto } from './dto/update-ficha-medica.dto';

@Controller('fichas-medicas')
export class FichasMedicasController {
  constructor(private readonly fichasMedicasService: FichasMedicasService) {}

  @Post()
  create(@Body() createFichaMedicaDto: CreateFichaMedicaDto) {
    return this.fichasMedicasService.create(createFichaMedicaDto);
  }

  @Get()
  findAll() {
    return this.fichasMedicasService.findAll();
  }

  @Get('paciente/:id')
  findByPaciente(@Param('id') id: string) {
    return this.fichasMedicasService.findByPaciente(+id);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.fichasMedicasService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateFichaMedicaDto: UpdateFichaMedicaDto,
  ) {
    return this.fichasMedicasService.update(+id, updateFichaMedicaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.fichasMedicasService.remove(+id);
  }
}
