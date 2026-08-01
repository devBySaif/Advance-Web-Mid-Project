import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { TeacherProfile } from '../profiles/teacher-profile.entity';

@Entity('thesis_topics')
export class ThesisTopic {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => TeacherProfile, { onDelete: 'CASCADE' })
  teacherProfile!: TeacherProfile;

  @Column()
  title!: string;

  @Column('text')
  description!: string;

  @Column({ length: 100 })
  researchArea!: string;

  @Column({ length: 20, default: 'available' })
  status!: string;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt!: Date;
}
