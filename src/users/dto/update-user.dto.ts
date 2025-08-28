import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

const UpdateUserSchema = z.object({
  name: z.string().min(1, 'Nome é obrigatório').optional(),
  email: z.string().email('E-mail inválido').optional(),
  phone: z.string().min(10, 'Telefone deve ter no mínimo 10 caracteres').optional(),
  password: z.string().min(6, 'Senha deve ter no mínimo 6 caracteres').optional(),
  avatarId: z.string().uuid().nullable().optional(),
});

export class UpdateUserDto extends createZodDto(UpdateUserSchema) {}