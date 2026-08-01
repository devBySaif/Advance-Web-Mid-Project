import { DataSource } from 'typeorm';
import { config } from 'dotenv';
import { User } from './users/user.entity';
import { AdminProfile } from './profiles/admin-profile.entity';
import { StudentProfile } from './profiles/student-profile.entity';
import { TeacherProfile } from './profiles/teacher-profile.entity';
import { AlumniProfile } from './profiles/alumni-profile.entity';
import { RecruitmentPost } from './posts/recruitment-post.entity';
import { ThesisTopic } from './posts/thesis-topic.entity';
import { OpportunityPost } from './posts/opportunity-post.entity';
import { Announcement } from './notifications/announcement.entity';
import { Notification } from './notifications/notification.entity';
import * as bcrypt from 'bcrypt';

config({ path: '.env' });

async function bootstrap() {
  const dataSource = new DataSource({
    type: 'postgres',
    host: process.env.POSTGRES_HOST ?? 'localhost',
    port: parseInt(process.env.POSTGRES_PORT ?? '5432', 10),
    username: process.env.POSTGRES_USER ?? 'postgres',
    password: process.env.POSTGRES_PASSWORD ?? '1234',
    database: process.env.POSTGRES_DB ?? 'Thesis-Connect',
    entities: [
      User,
      AdminProfile,
      StudentProfile,
      TeacherProfile,
      AlumniProfile,
      RecruitmentPost,
      ThesisTopic,
      OpportunityPost,
      Announcement,
      Notification,
    ],
    synchronize: true,
  });

  await dataSource.initialize();
  const userRepo = dataSource.getRepository(User);
  const adminProfileRepo = dataSource.getRepository(AdminProfile);
  const studentProfileRepo = dataSource.getRepository(StudentProfile);
  const teacherProfileRepo = dataSource.getRepository(TeacherProfile);
  const alumniProfileRepo = dataSource.getRepository(AlumniProfile);
  const recruitRepo = dataSource.getRepository(RecruitmentPost);
  const thesisRepo = dataSource.getRepository(ThesisTopic);
  const opportunityRepo = dataSource.getRepository(OpportunityPost);
  const announcementRepo = dataSource.getRepository(Announcement);
  const notificationRepo = dataSource.getRepository(Notification);

  await notificationRepo.delete({});
  await announcementRepo.delete({});
  await opportunityRepo.delete({});
  await thesisRepo.delete({});
  await recruitRepo.delete({});
  await studentProfileRepo.delete({});
  await teacherProfileRepo.delete({});
  await alumniProfileRepo.delete({});
  await adminProfileRepo.delete({});
  await userRepo.delete({});

  const password = await bcrypt.hash('Admin@123', 10);
  const adminUser = userRepo.create({
    email: 'admin@thesis-connect.com',
    password,
    role: 'admin',
    isVerified: true,
  });
  await userRepo.save(adminUser);
  await adminProfileRepo.save({ user: adminUser, fullName: 'Super Admin', phone: '1234567890' });

  const studentUser = userRepo.create({
    email: 'student1@example.com',
    password: await bcrypt.hash('Student@123', 10),
    role: 'student',
    isVerified: false,
  });
  await userRepo.save(studentUser);
  await studentProfileRepo.save({
    user: studentUser,
    studentId: 'STU1001',
    fullName: 'Student One',
    department: 'Computer Science',
    semester: '6th',
    cgpa: 3.80,
    phone: '0123456789',
    bio: 'Interested in thesis on AI and web development.',
  });

  const teacherUser = userRepo.create({
    email: 'teacher1@example.com',
    password: await bcrypt.hash('Teacher@123', 10),
    role: 'teacher',
    isVerified: true,
  });
  await userRepo.save(teacherUser);
  await teacherProfileRepo.save({
    user: teacherUser,
    teacherId: 'TCH1001',
    fullName: 'Teacher One',
    designation: 'Assistant Professor',
    department: 'Computer Science',
    office: 'CSE-205',
    phone: '0987654321',
    bio: 'Supervises thesis in software engineering.',
  });

  const alumniUser = userRepo.create({
    email: 'alumni1@example.com',
    password: await bcrypt.hash('Alumni@123', 10),
    role: 'alumni',
    isVerified: true,
  });
  await userRepo.save(alumniUser);
  await alumniProfileRepo.save({
    user: alumniUser,
    fullName: 'Alumni One',
    company: 'Tech Corp',
    jobTitle: 'Software Engineer',
    graduationYear: '2022',
    phone: '0112233445',
    linkedin: 'https://linkedin.com/in/alumni1',
  });

  const studentProfile = await studentProfileRepo.findOneBy({ studentId: 'STU1001' });
  if (!studentProfile) throw new Error('Student profile not found in seed');
  await recruitRepo.save({
    studentProfile,
    title: 'Thesis Team Recruitment',
    description: 'Looking for 2 teammates to build an AI-based project.',
    requiredMembers: 2,
    deadline: new Date('2026-09-30'),
    status: 'open',
  });

  const teacherProfile = await teacherProfileRepo.findOneBy({ teacherId: 'TCH1001' });
  if (!teacherProfile) throw new Error('Teacher profile not found in seed');
  await thesisRepo.save({
    teacherProfile,
    title: 'Intelligent Tutoring System',
    description: 'Research on adaptive tutoring systems for web applications.',
    researchArea: 'Artificial Intelligence',
    status: 'available',
  });

  const alumniProfile = await alumniProfileRepo.findOneBy({ fullName: 'Alumni One' });
  if (!alumniProfile) throw new Error('Alumni profile not found in seed');
  await opportunityRepo.save({
    alumniProfile,
    title: 'Frontend Internship',
    description: 'Internship opportunity for UI/UX and Angular development.',
    company: 'Tech Corp',
    opportunityType: 'Internship',
    deadline: new Date('2026-10-15'),
    status: 'open',
  });

  const adminProfile = await adminProfileRepo.findOne({ where: { fullName: 'Super Admin' } });
  if (!adminProfile) throw new Error('Admin profile not found in seed');
  await announcementRepo.save({
    adminProfile,
    title: 'Welcome to ThesisConnect',
    description: 'The platform is live. Admins can now manage approvals and users.',
  });

  console.log('Seeding complete. Admin login: admin@thesis-connect.com / Admin@123');
  await dataSource.destroy();
}

bootstrap().catch((error) => {
  console.error(error);
  process.exit(1);
});
