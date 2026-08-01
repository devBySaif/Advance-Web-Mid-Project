import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, ManyToMany } from 'typeorm';
import { AdminProfile } from '../profiles/admin-profile.entity';
import { AlumniProfile } from '../profiles/alumni-profile.entity';
import { StudentProfile } from '../profiles/student-profile.entity';
import { TeacherProfile } from '../profiles/teacher-profile.entity';
import { Notification } from '../notifications/notification.entity';
import { UserGroup } from '../admin/group.entity';

export type UserRole = 'student' | 'teacher' | 'alumni' | 'admin';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  email!: string;

  @Column()
  password!: string;

  @Column({ type: 'varchar', length: 20, default: 'student' })
  role!: UserRole;

  @Column({ default: false })
  isVerified!: boolean;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt!: Date;

  @OneToMany(() => AdminProfile, (profile) => profile.user)
  adminProfiles?: AdminProfile[];

  @OneToMany(() => StudentProfile, (profile) => profile.user)
  studentProfiles?: StudentProfile[];

  @OneToMany(() => TeacherProfile, (profile) => profile.user)
  teacherProfiles?: TeacherProfile[];

  @OneToMany(() => AlumniProfile, (profile) => profile.user)
  alumniProfiles?: AlumniProfile[];

  @OneToMany(() => Notification, (notification) => notification.user)
  notifications?: Notification[];

  @ManyToMany(() => UserGroup, (group) => group.users)
  groups?: UserGroup[];
}
