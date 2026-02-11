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
import { CitasMedicasService } from './citas-medicas.service';
import { CreateCitaMedicaDto } from './dto/create-cita-medica.dto';
import { UpdateCitaMedicaDto } from './dto/update-cita-medica.dto';

@Controller('citas-medicas')
export class CitasMedicasController {
  constructor(private readonly citasMedicasService: CitasMedicasService) {}

  @Post()
  create(@Body() createCitaMedicaDto: CreateCitaMedicaDto) {
    return this.citasMedicasService.create(createCitaMedicaDto);
  }

  @Get()
  findAll() {
    return this.citasMedicasService.findAll();
  }

  @Get('medico/:id')
  findByMedico(@Param('id') id: string) {
    return this.citasMedicasService.findByMedico(+id);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.citasMedicasService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateCitaMedicaDto: UpdateCitaMedicaDto,
  ) {
    return this.citasMedicasService.update(+id, updateCitaMedicaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.citasMedicasService.remove(+id);
  }
}
