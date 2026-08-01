import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
  Req,
  UnauthorizedException,
  UseGuards,
  ValidationPipe,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { AdminService } from './admin.service';
import { CreateAdminDto } from './dto/create-admin.dto';
import { LoginAdminDto } from './dto/login-admin.dto';
import { ApproveUserDto } from './dto/approve-user.dto';
import { CreateGroupDto } from './admin.routes.dto';
import { UpdateGroupDto } from './dto/update-group.dto';

@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Post('login')
  async login(@Body(new ValidationPipe({ whitelist: true })) body: LoginAdminDto) {
    return this.adminService.loginAdmin(body.email, body.password);
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin')
  @Post('logout')
  async logout(@Req() request: { headers: { authorization?: string } }) {
    return this.adminService.logoutAdmin(this.getBearerToken(request));
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin')
  @Post('create-admin')
  async createAdmin(@Body(new ValidationPipe({ whitelist: true })) body: CreateAdminDto) {
    return this.adminService.createAdmin(body);
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin')
  @Get('admins')
  async getAdmins() {
    return this.adminService.getAdminUsers();
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin')
  @Delete('user/:id')
  async deleteUser(@Param('id') id: string) {
    return this.adminService.deleteUser(Number(id));
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin')
  @Patch('approve/:id')
  async approveUser(
    @Param('id') id: string,
    @Body(new ValidationPipe({ whitelist: true })) body: ApproveUserDto,
  ) {
    if (!body.verified) {
      return { updated: false };
    }
    return this.adminService.approveUser(Number(id));
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin')
  @Post('groups')
  async createGroup(@Body(new ValidationPipe({ whitelist: true })) body: CreateGroupDto) {
    return this.adminService.createGroup(body);
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin')
  @Get('groups')
  async getGroups() {
    return this.adminService.getGroups();
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin')
  @Put('groups/:id')
  async updateGroup(
    @Param('id') id: string,
    @Body(new ValidationPipe({ whitelist: true })) body: UpdateGroupDto,
  ) {
    return this.adminService.updateGroup(Number(id), body);
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin')
  @Delete('groups/:id')
  async deleteGroup(@Param('id') id: string) {
    return this.adminService.deleteGroup(Number(id));
  }

  private getBearerToken(request: { headers: { authorization?: string } }) {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    if (type !== 'Bearer' || !token) {
      throw new UnauthorizedException('Bearer token is required');
    }

    return token;
  }
}
