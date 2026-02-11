/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FichaHistorialService } from './ficha-historial.service';
import { FichaHistorialController } from './ficha-historial.controller';
import { FichaHistorial } from './entities/ficha-historial.entity';

@Module({
  imports: [TypeOrmModule.forFeature([FichaHistorial])],
  controllers: [FichaHistorialController],
  providers: [FichaHistorialService],
})
export class FichaHistorialModule {}
