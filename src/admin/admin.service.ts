import { Injectable, NotFoundException, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from '../users/user.entity';
import { AdminProfile } from '../profiles/admin-profile.entity';
import { AuthService } from '../auth/auth.service';
import { NotificationService } from '../notification/notification.service';
import { UserGroup } from './group.entity';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(AdminProfile)
    private adminProfileRepository: Repository<AdminProfile>,
    @InjectRepository(UserGroup)
    private groupRepository: Repository<UserGroup>,
    private authService: AuthService,
    private notificationService: NotificationService,
  ) {}

  async approveUser(userId: number) {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    user.isVerified = true;
    await this.userRepository.save(user);

    await this.notificationService.sendVerificationNotification(user);
    return user;
  }

  async createAdmin(data: { email: string; password: string; fullName: string; phone?: string }) {
    const existing = await this.userRepository.findOne({ where: { email: data.email } });
    if (existing) {
      throw new UnauthorizedException('Email already registered');
    }
    const passwordHash = await bcrypt.hash(data.password, 10);
    const user = this.userRepository.create({
      email: data.email,
      password: passwordHash,
      role: 'admin',
      isVerified: true,
    });
    const createdUser = await this.userRepository.save(user);
    const profile = this.adminProfileRepository.create({
      user: createdUser,
      fullName: data.fullName,
      phone: data.phone,
    });
    await this.adminProfileRepository.save(profile);
    return createdUser;
  }

  async loginAdmin(email: string, password: string) {
    const user = await this.authService.validateUser(email, password);
    if (!user || user.role !== 'admin') {
      throw new UnauthorizedException('Invalid credentials or unauthorized');
    }
    return this.authService.login(user);
  }

  logoutAdmin(token: string) {
    return this.authService.logout(token);
  }

  async getAdminUsers() {
    return this.userRepository.find({ where: { role: 'admin' } });
  }

  async deleteUser(id: number) {
    const user = await this.userRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    await this.userRepository.delete(id);
    return { deleted: true };
  }

  async createGroup(data: { name: string; userIds?: number[] }) {
    const group = this.groupRepository.create({ name: data.name });
    if (data.userIds?.length) {
      const users = await this.userRepository.findBy({ id: In(data.userIds) });
      if (users.length !== data.userIds.length) {
        throw new BadRequestException('Some users not found');
      }
      group.users = users;
    }
    return this.groupRepository.save(group);
  }

  async updateGroup(id: number, data: { name?: string; userIds?: number[] }) {
    const group = await this.groupRepository.findOne({ where: { id }, relations: ['users'] });
    if (!group) {
      throw new NotFoundException('Group not found');
    }
    if (data.name) {
      group.name = data.name;
    }
    if (data.userIds) {
      const users = await this.userRepository.findBy({ id: In(data.userIds) });
      if (users.length !== data.userIds.length) {
        throw new BadRequestException('Some users not found');
      }
      group.users = users;
    }
    return this.groupRepository.save(group);
  }

  async getGroups() {
    return this.groupRepository.find({ relations: ['users'] });
  }

  async deleteGroup(id: number) {
    const group = await this.groupRepository.findOne({ where: { id } });
    if (!group) {
      throw new NotFoundException('Group not found');
    }
    await this.groupRepository.delete(id);
    return { deleted: true };
  }
}
