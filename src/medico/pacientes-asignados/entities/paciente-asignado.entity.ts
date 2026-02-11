/* eslint-disable prettier/prettier */
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Medico } from '../../medicos/entities/medico.entity';
import { Paciente } from '../../pacientes/entities/paciente.entity';

@Entity('pacientes_asignados')
export class PacienteAsignado {
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true })
  id: number;

  @Column({ name: 'medico_id', type: 'int', unsigned: true })
  medicoId: number;

  @ManyToOne(() => Medico)
  @JoinColumn({ name: 'medico_id' })
  medico: Medico;

  @Column({ name: 'paciente_id', type: 'int', unsigned: true })
  pacienteId: number;

  @ManyToOne(() => Paciente)
  @JoinColumn({ name: 'paciente_id' })
  paciente: Paciente;

  @CreateDateColumn({ name: 'fecha_asignacion', type: 'datetime' })
  fechaAsignacion: Date;

  @Column({ type: 'boolean', default: true })
  activo: boolean;
}
