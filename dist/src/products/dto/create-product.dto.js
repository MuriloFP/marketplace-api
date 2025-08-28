"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateProductDto = void 0;
const nestjs_zod_1 = require("nestjs-zod");
const zod_1 = require("zod");
const CreateProductSchema = zod_1.z.object({
    title: zod_1.z.string().min(1, 'Título é obrigatório'),
    description: zod_1.z.string().min(1, 'Descrição é obrigatória'),
    priceInCents: zod_1.z.number().int().positive('Preço deve ser maior que zero'),
    categoryId: zod_1.z.string().uuid('ID da categoria inválido'),
    attachmentsIds: zod_1.z.array(zod_1.z.string().uuid()).optional(),
});
class CreateProductDto extends (0, nestjs_zod_1.createZodDto)(CreateProductSchema) {
}
exports.CreateProductDto = CreateProductDto;
//# sourceMappingURL=create-product.dto.js.map