import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { AlumniProfile } from '../profiles/alumni-profile.entity';

@Entity('opportunity_posts')
export class OpportunityPost {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => AlumniProfile, { onDelete: 'CASCADE' })
  alumniProfile!: AlumniProfile;

  @Column()
  title!: string;

  @Column('text')
  description!: string;

  @Column({ length: 100 })
  company!: string;

  @Column({ length: 50 })
  opportunityType!: string;

  @Column({ type: 'date', nullable: true })
  deadline?: Date;

  @Column({ length: 20, default: 'open' })
  status!: string;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt!: Date;
}
