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
import { FichaHistorialService } from './ficha-historial.service';
import { CreateFichaHistorialDto } from './dto/create-ficha-historial.dto';
import { UpdateFichaHistorialDto } from './dto/update-ficha-historial.dto';

@Controller('ficha-historial')
export class FichaHistorialController {
  constructor(private readonly fichaHistorialService: FichaHistorialService) {}

  @Post()
  create(@Body() createFichaHistorialDto: CreateFichaHistorialDto) {
    return this.fichaHistorialService.create(createFichaHistorialDto);
  }

  @Get()
  findAll() {
    return this.fichaHistorialService.findAll();
  }

  // Endpoint para traer las hojas del folder
  @Get('ficha/:id')
  findByFicha(@Param('id') id: string) {
    return this.fichaHistorialService.findByFicha(+id);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.fichaHistorialService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateFichaHistorialDto: UpdateFichaHistorialDto,
  ) {
    return this.fichaHistorialService.update(+id, updateFichaHistorialDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.fichaHistorialService.remove(+id);
  }
}
