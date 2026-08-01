import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MailerModule } from '@nestjs-modules/mailer';
import { join } from 'path';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { AdminModule } from './admin/admin.module';
import { NotificationModule } from './notification/notification.module';
import { User } from './users/user.entity';
import { StudentProfile } from './profiles/student-profile.entity';
import { TeacherProfile } from './profiles/teacher-profile.entity';
import { AlumniProfile } from './profiles/alumni-profile.entity';
import { AdminProfile } from './profiles/admin-profile.entity';
import { RecruitmentPost } from './posts/recruitment-post.entity';
import { ThesisTopic } from './posts/thesis-topic.entity';
import { OpportunityPost } from './posts/opportunity-post.entity';
import { Announcement } from './notifications/announcement.entity';
import { Notification } from './notifications/notification.entity';
import { UserGroup } from './admin/group.entity';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get<string>('POSTGRES_HOST'),
        port: parseInt(config.get<string>('POSTGRES_PORT', '5432'), 10),
        username: config.get<string>('POSTGRES_USER'),
        password: config.get<string>('POSTGRES_PASSWORD'),
        database: config.get<string>('POSTGRES_DB'),
        entities: [
          User,
          StudentProfile,
          TeacherProfile,
          AlumniProfile,
          AdminProfile,
          RecruitmentPost,
          ThesisTopic,
          OpportunityPost,
          Announcement,
          Notification,
          UserGroup,
        ],
        synchronize: true,
      }),
    }),
    MailerModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        transport: {
          host: config.get<string>('SMTP_HOST'),
          port: parseInt(config.get<string>('SMTP_PORT', '587'), 10),
          secure: false,
          auth: {
            user: config.get<string>('SMTP_USER'),
            pass: config.get<string>('SMTP_PASS'),
          },
        },
        defaults: {
          from: config.get<string>('MAIL_FROM'),
        },
      }),
    }),
    UsersModule,
    AuthModule,
    AdminModule,
    NotificationModule,
  ],
})
export class AppModule {}
