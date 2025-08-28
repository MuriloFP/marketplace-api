"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateUserDto = void 0;
const nestjs_zod_1 = require("nestjs-zod");
const zod_1 = require("zod");
const UpdateUserSchema = zod_1.z.object({
    name: zod_1.z.string().min(1, 'Nome é obrigatório').optional(),
    email: zod_1.z.string().email('E-mail inválido').optional(),
    phone: zod_1.z.string().min(10, 'Telefone deve ter no mínimo 10 caracteres').optional(),
    password: zod_1.z.string().min(6, 'Senha deve ter no mínimo 6 caracteres').optional(),
    avatarId: zod_1.z.string().uuid().nullable().optional(),
});
class UpdateUserDto extends (0, nestjs_zod_1.createZodDto)(UpdateUserSchema) {
}
exports.UpdateUserDto = UpdateUserDto;
//# sourceMappingURL=update-user.dto.js.map