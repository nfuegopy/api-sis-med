/* eslint-disable prettier/prettier */
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Paciente } from '../../pacientes/entities/paciente.entity';

@Entity('fichas_medicas')
export class FichaMedica {
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true })
  id: number;

  @Column({ name: 'paciente_id', type: 'int', unsigned: true, unique: true })
  pacienteId: number;

  @OneToOne(() => Paciente)
  @JoinColumn({ name: 'paciente_id' })
  paciente: Paciente;

  @Column({ name: 'codigo_ficha', type: 'varchar', length: 50, unique: true })
  codigoFicha: string; // Ej: FIC-2026-001

  @CreateDateColumn({ name: 'fecha_apertura', type: 'timestamp' })
  fechaApertura: Date;

  @Column({ name: 'antecedentes_generales', type: 'text', nullable: true })
  antecedentesGenerales: string; // Alergias, diabetes, etc.
}
