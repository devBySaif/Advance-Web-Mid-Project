import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from '../users/users.module';
import { AuthModule } from '../auth/auth.module';
import { AdminController } from './admin.controller';
import { AdminService } from './admin.service';
import { User } from '../users/user.entity';
import { AdminProfile } from '../profiles/admin-profile.entity';
import { NotificationModule } from '../notification/notification.module';
import { UserGroup } from './group.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([User, AdminProfile, UserGroup]),
    UsersModule,
    AuthModule,
    NotificationModule,
  ],
  controllers: [AdminController],
  providers: [AdminService],
})
export class AdminModule {}
