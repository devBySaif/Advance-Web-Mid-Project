import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { AdminProfile } from '../profiles/admin-profile.entity';

@Entity('announcements')
export class Announcement {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => AdminProfile, { onDelete: 'SET NULL', nullable: true })
  adminProfile?: AdminProfile;

  @Column()
  title!: string;

  @Column('text')
  description!: string;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt!: Date;
}
