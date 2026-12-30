import { Injectable } from '@nestjs/common';
import { User } from './user.entity.js';

// Armazenamento em memória: os dados somem quando a API é reiniciada
@Injectable()
export class UsersRepository {
  private readonly users = new Map<string, User>();

  save(user: User): User {
    this.users.set(user.id, user);
    return user;
  }

  findAll(): User[] {
    return [...this.users.values()];
  }

  findById(id: string): User | undefined {
    return this.users.get(id);
  }

  findByEmail(email: string): User | undefined {
    return this.findAll().find((user) => user.email === email);
  }
}
