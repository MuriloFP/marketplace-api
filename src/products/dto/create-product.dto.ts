import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

const CreateProductSchema = z.object({
  title: z.string().min(1, 'Título é obrigatório'),
  description: z.string().min(1, 'Descrição é obrigatória'),
  priceInCents: z.number().int().positive('Preço deve ser maior que zero'),
  categoryId: z.string().uuid('ID da categoria inválido'),
  attachmentsIds: z.array(z.string().uuid()).optional(),
});

export class CreateProductDto extends createZodDto(CreateProductSchema) {}