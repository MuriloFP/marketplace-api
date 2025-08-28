import { z } from 'zod';
declare const UpdateProductDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    title: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    priceInCents: z.ZodOptional<z.ZodNumber>;
    categoryId: z.ZodOptional<z.ZodString>;
    attachmentsIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
}, z.core.$strip>> & {
    io: "input";
};
export declare class UpdateProductDto extends UpdateProductDto_base {
}
export {};
