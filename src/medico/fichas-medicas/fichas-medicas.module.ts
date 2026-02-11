/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FichasMedicasService } from './fichas-medicas.service';
import { FichasMedicasController } from './fichas-medicas.controller';
import { FichaMedica } from './entities/ficha-medica.entity';

@Module({
  imports: [TypeOrmModule.forFeature([FichaMedica])],
  controllers: [FichasMedicasController],
  providers: [FichasMedicasService],
  exports: [FichasMedicasService], // Lo exportaremos porque el Historial lo necesitará
})
export class FichasMedicasModule {}
