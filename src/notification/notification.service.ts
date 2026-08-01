import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MailerService } from '@nestjs-modules/mailer';
import { Notification } from '../notifications/notification.entity';
import { User } from '../users/user.entity';

@Injectable()
export class NotificationService {
  constructor(
    @InjectRepository(Notification)
    private notificationRepository: Repository<Notification>,
    private mailerService: MailerService,
  ) {}

  async sendVerificationNotification(user: User) {
    const message =
      'Dear User,\n\n' +
      'Congratulations! Your ThesisConnect account has been approved.\n\n' +
      'You can now log in and access all the features of the platform, including finding thesis teammates, connecting with supervisors, and collaborating on research projects.\n\n' +
      'We wish you all the best for your thesis journey!\n\n' +
      'Best regards,\n' +
      'The ThesisConnect Team';

    const notification = this.notificationRepository.create({
      user,
      title: 'Account Approved',
      message,
      isRead: false,
    });
    await this.notificationRepository.save(notification);

    await this.mailerService.sendMail({
      to: user.email,
      subject: 'Your ThesisConnect account has been approved',
      text: message,
      html: `
        <p>Dear User,</p>
        <p><strong>Congratulations!</strong> Your ThesisConnect account has been approved.</p>
        <p>You can now log in and access all the features of the platform, including finding thesis teammates, connecting with supervisors, and collaborating on research projects.</p>
        <p>We wish you all the best for your thesis journey!</p>
        <p>Best regards,<br><strong>The ThesisConnect Team</strong></p>
      `,
    });
  }
}
