import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MailerModule } from '@nestjs-modules/mailer';
import { UsersModule } from '../users/users.module';
import { NotificationService } from './notification.service';
import { Notification } from '../notifications/notification.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Notification]), UsersModule, MailerModule],
  providers: [NotificationService],
  exports: [NotificationService],
})
export class NotificationModule {}
