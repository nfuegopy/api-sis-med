/* eslint-disable prettier/prettier */
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { FichaMedica } from '../../fichas-medicas/entities/ficha-medica.entity';
import { Medico } from '../../medicos/entities/medico.entity';

@Entity('ficha_historial')
export class FichaHistorial {
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true })
  id: number;

  @Column({ name: 'ficha_medica_id', type: 'int', unsigned: true })
  fichaMedicaId: number;

  @ManyToOne(() => FichaMedica)
  @JoinColumn({ name: 'ficha_medica_id' })
  fichaMedica: FichaMedica;

  @Column({ name: 'medico_id', type: 'int', unsigned: true })
  medicoId: number;

  @ManyToOne(() => Medico)
  @JoinColumn({ name: 'medico_id' })
  medico: Medico;

  @CreateDateColumn({ name: 'fecha_consulta', type: 'timestamp' })
  fechaConsulta: Date;

  @Column({ name: 'motivo_consulta', type: 'varchar', length: 255 })
  motivoConsulta: string;

  @Column({ type: 'text' })
  diagnostico: string;

  @Column({ name: 'tratamiento_receta', type: 'text', nullable: true })
  tratamientoReceta: string;

  @Column({ name: 'notas_privadas', type: 'text', nullable: true })
  notasPrivadas: string;
}
