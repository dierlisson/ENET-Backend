import { IsEnum, IsOptional } from 'class-validator';
import { UserRole } from '../user.entity.js';

export class ListUsersQueryDto {
  @IsOptional()
  @IsEnum(UserRole, { message: 'role deve ser admin ou member' })
  role?: UserRole;
}
