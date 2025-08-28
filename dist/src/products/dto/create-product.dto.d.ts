import { z } from 'zod';
declare const CreateProductDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    title: z.ZodString;
    description: z.ZodString;
    priceInCents: z.ZodNumber;
    categoryId: z.ZodString;
    attachmentsIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
}, z.core.$strip>> & {
    io: "input";
};
export declare class CreateProductDto extends CreateProductDto_base {
}
export {};
