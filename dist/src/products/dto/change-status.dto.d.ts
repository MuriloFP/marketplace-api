import { z } from 'zod';
declare const ChangeStatusDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    status: z.ZodEnum<{
        available: "available";
        sold: "sold";
        cancelled: "cancelled";
    }>;
}, z.core.$strip>> & {
    io: "input";
};
export declare class ChangeStatusDto extends ChangeStatusDto_base {
}
export {};
