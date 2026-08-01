import { Column, CreateDateColumn, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from 'typeorm';
import { User } from '../users/user.entity';

@Entity('alumni_profiles')
export class AlumniProfile {
  @PrimaryGeneratedColumn()
  id!: number;

  @OneToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user!: User;

  @Column()
  fullName!: string;

  @Column({ length: 100 })
  company!: string;

  @Column({ length: 100 })
  jobTitle!: string;

  @Column({ length: 20 })
  graduationYear!: string;

  @Column({ length: 20, nullable: true })
  phone?: string;

  @Column({ nullable: true })
  linkedin?: string;

  @Column({ type: 'text', nullable: true })
  bio?: string;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt!: Date;
}
