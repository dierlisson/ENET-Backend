import { randomUUID } from 'node:crypto';
import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { User, UserRole } from './user.entity.js';
import { UsersRepository } from './users.repository.js';

@Injectable()
export class UsersService {
  constructor(private readonly repository: UsersRepository) {}

  create(dto: CreateUserDto): User {
    this.ensureEmailIsFree(dto.email);
    return this.repository.save({
      id: randomUUID(),
      name: dto.name,
      email: dto.email,
      role: dto.role,
    });
  }

  findAll(role?: UserRole): User[] {
    const users = this.repository.findAll();
    return role ? users.filter((user) => user.role === role) : users;
  }

  findOne(id: string): User {
    const user = this.repository.findById(id);
    if (!user) throw new NotFoundException('Usuário não encontrado');
    return user;
  }

  update(id: string, dto: UpdateUserDto): User {
    const user = this.findOne(id);
    // O class-transformer cria no DTO as propriedades não enviadas, com valor undefined
    const changes = Object.fromEntries(
      Object.entries(dto).filter(([, value]) => value !== undefined),
    ) as UpdateUserDto;

    if (Object.keys(changes).length === 0) {
      throw new BadRequestException('Informe ao menos um campo para atualizar');
    }
    if (changes.email) this.ensureEmailIsFree(changes.email, id);

    return this.repository.save({ ...user, ...changes });
  }

  private ensureEmailIsFree(email: string, ownerId?: string): void {
    const owner = this.repository.findByEmail(email);
    if (owner && owner.id !== ownerId) {
      throw new ConflictException('Já existe um usuário com este email');
    }
  }
}
