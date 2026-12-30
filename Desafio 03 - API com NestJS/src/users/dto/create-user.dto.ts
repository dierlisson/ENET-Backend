import { Transform } from 'class-transformer';
import { IsEmail, IsEnum, IsString, Length } from 'class-validator';
import { UserRole } from '../user.entity.js';

export class CreateUserDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @Length(2, 100, { message: 'name deve ter de 2 a 100 caracteres' })
  @IsString({ message: 'name é obrigatório e deve ser um texto' })
  name: string;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim().toLowerCase() : value))
  @IsEmail({}, { message: 'email é obrigatório e deve ser um endereço válido' })
  email: string;

  @IsEnum(UserRole, { message: 'role é obrigatório e deve ser admin ou member' })
  role: UserRole;
}
