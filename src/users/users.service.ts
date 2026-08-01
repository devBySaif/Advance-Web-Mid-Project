import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  findByEmail(email: string) {
    return this.usersRepository.findOne({ where: { email } });
  }

  findById(id: number) {
    return this.usersRepository.findOne({ where: { id } });
  }

  async create(user: Partial<User>) {
    const entity = this.usersRepository.create(user);
    return this.usersRepository.save(entity);
  }

  async update(id: number, data: Partial<User>) {
    await this.usersRepository.update(id, data);
    return this.findById(id);
  }

  async findUnverified() {
    return this.usersRepository.find({ where: { isVerified: false } });
  }
}
