/* eslint-disable prettier/prettier */
import {
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Persona } from 'src/gestion/personas/entities/persona.entity';

@Entity('pacientes')
export class Paciente {
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true })
  id: number;

  // --- ESTA ES LA LÍNEA QUE PROBABLEMENTE TE FALTA ---
  @Column({ name: 'persona_id', type: 'int', unsigned: true, unique: true })
  personaId: number;
  // ---------------------------------------------------

  @OneToOne(() => Persona)
  @JoinColumn({ name: 'persona_id' })
  persona: Persona;

  @Column({
    name: 'grupo_sanguineo',
    type: 'varchar',
    length: 10,
    nullable: true,
  })
  grupoSanguineo: string;

  @Column({ name: 'fecha_nacimiento', type: 'date', nullable: true })
  fechaNacimiento: Date;
}
