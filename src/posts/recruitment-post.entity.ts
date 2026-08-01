import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { StudentProfile } from '../profiles/student-profile.entity';

@Entity('recruitment_posts')
export class RecruitmentPost {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => StudentProfile, { onDelete: 'CASCADE' })
  studentProfile!: StudentProfile;

  @Column()
  title!: string;

  @Column('text')
  description!: string;

  @Column({ type: 'int' })
  requiredMembers!: number;

  @Column({ type: 'date' })
  deadline!: Date;

  @Column({ length: 20, default: 'open' })
  status!: string;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt!: Date;
}
