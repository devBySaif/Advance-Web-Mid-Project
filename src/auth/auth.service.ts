import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { User } from '../users/user.entity';

@Injectable()
export class AuthService {
  private readonly blacklistedTokens = new Map<string, number>();

  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async validateUser(email: string, password: string): Promise<User | null> {
    const user = await this.usersService.findByEmail(email);
    if (!user) return null;
    const passwordsMatch = await bcrypt.compare(password, user.password);
    if (passwordsMatch) {
      return user;
    }
    return null;
  }

  async login(user: User) {
    const payload = { email: user.email, sub: user.id, role: user.role };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }

  logout(token: string) {
    const decoded = this.jwtService.decode(token) as { exp?: number } | null;
    const expiresAt = decoded?.exp ? decoded.exp * 1000 : Date.now() + 60 * 60 * 1000;

    this.blacklistedTokens.set(token, expiresAt);
    return { loggedOut: true };
  }

  isTokenBlacklisted(token: string) {
    const expiresAt = this.blacklistedTokens.get(token);
    if (!expiresAt) {
      return false;
    }

    if (expiresAt <= Date.now()) {
      this.blacklistedTokens.delete(token);
      return false;
    }

    return true;
  }

  async registerAdmin(adminUser: { email: string; password: string }) {
    const existing = await this.usersService.findByEmail(adminUser.email);
    if (existing) {
      throw new UnauthorizedException('Email already registered');
    }
    const hashedPassword = await bcrypt.hash(adminUser.password, 10);
    const created = await this.usersService.create({
      email: adminUser.email,
      password: hashedPassword,
      role: 'admin',
      isVerified: true,
    });
    return created;
  }
}
