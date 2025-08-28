import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

const ChangeStatusSchema = z.object({
  status: z.enum(['available', 'sold', 'cancelled']),
});

export class ChangeStatusDto extends createZodDto(ChangeStatusSchema) {}