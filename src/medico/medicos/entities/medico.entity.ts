/* eslint-disable prettier/prettier */
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Persona } from 'src/gestion/personas/entities/persona.entity';
import { Especialidad } from '../../especialidades/entities/especialidad.entity';

@Entity('medicos')
export class Medico {
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true })
  id: number;

  @Column({ name: 'persona_id', type: 'int', unsigned: true, unique: true })
  personaId: number; // Mapeamos la columna explícitamente para facilitar validaciones

  @OneToOne(() => Persona)
  @JoinColumn({ name: 'persona_id' })
  persona: Persona;

  @Column({ name: 'especialidad_id', type: 'int', unsigned: true })
  especialidadId: number;

  @ManyToOne(() => Especialidad)
  @JoinColumn({ name: 'especialidad_id' })
  especialidad: Especialidad;

  @Column({ name: 'matricula_profesional', type: 'varchar', length: 50 })
  matriculaProfesional: string;

  @Column({ type: 'boolean', default: true })
  activo: boolean;
}
