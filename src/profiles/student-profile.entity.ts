import { Column, CreateDateColumn, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from 'typeorm';
import { User } from '../users/user.entity';

@Entity('student_profiles')
export class StudentProfile {
  @PrimaryGeneratedColumn()
  id!: number;

  @OneToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user!: User;

  @Column({ unique: true })
  studentId!: string;

  @Column()
  fullName!: string;

  @Column({ length: 100 })
  department!: string;

  @Column({ length: 20 })
  semester!: string;

  @Column({ type: 'decimal', precision: 3, scale: 2, nullable: true })
  cgpa?: number;

  @Column({ length: 20, nullable: true })
  phone?: string;

  @Column({ type: 'text', nullable: true })
  bio?: string;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt!: Date;
}
