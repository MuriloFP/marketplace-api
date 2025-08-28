import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

const UpdateProductSchema = z.object({
  title: z.string().min(1, 'Título é obrigatório').optional(),
  description: z.string().min(1, 'Descrição é obrigatória').optional(),
  priceInCents: z.number().int().positive('Preço deve ser maior que zero').optional(),
  categoryId: z.string().uuid('ID da categoria inválido').optional(),
  attachmentsIds: z.array(z.string().uuid()).optional(),
});

export class UpdateProductDto extends createZodDto(UpdateProductSchema) {}