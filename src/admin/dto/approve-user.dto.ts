import { IsBoolean } from 'class-validator';

export class ApproveUserDto {
  @IsBoolean()
  verified!: boolean;
}
