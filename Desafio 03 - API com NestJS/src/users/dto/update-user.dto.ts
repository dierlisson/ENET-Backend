import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto.js';

// skipNullProperties: false faz um campo enviado como null ser rejeitado em vez de gravado
export class UpdateUserDto extends PartialType(CreateUserDto, { skipNullProperties: false }) {}
