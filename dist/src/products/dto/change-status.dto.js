"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChangeStatusDto = void 0;
const nestjs_zod_1 = require("nestjs-zod");
const zod_1 = require("zod");
const ChangeStatusSchema = zod_1.z.object({
    status: zod_1.z.enum(['available', 'sold', 'cancelled']),
});
class ChangeStatusDto extends (0, nestjs_zod_1.createZodDto)(ChangeStatusSchema) {
}
exports.ChangeStatusDto = ChangeStatusDto;
//# sourceMappingURL=change-status.dto.js.map