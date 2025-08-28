"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateProductDto = void 0;
const nestjs_zod_1 = require("nestjs-zod");
const zod_1 = require("zod");
const UpdateProductSchema = zod_1.z.object({
    title: zod_1.z.string().min(1, 'Título é obrigatório').optional(),
    description: zod_1.z.string().min(1, 'Descrição é obrigatória').optional(),
    priceInCents: zod_1.z.number().int().positive('Preço deve ser maior que zero').optional(),
    categoryId: zod_1.z.string().uuid('ID da categoria inválido').optional(),
    attachmentsIds: zod_1.z.array(zod_1.z.string().uuid()).optional(),
});
class UpdateProductDto extends (0, nestjs_zod_1.createZodDto)(UpdateProductSchema) {
}
exports.UpdateProductDto = UpdateProductDto;
//# sourceMappingURL=update-product.dto.js.map