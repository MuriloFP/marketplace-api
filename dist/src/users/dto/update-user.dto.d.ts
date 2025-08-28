import { z } from 'zod';
declare const UpdateUserDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    email: z.ZodOptional<z.ZodString>;
    phone: z.ZodOptional<z.ZodString>;
    password: z.ZodOptional<z.ZodString>;
    avatarId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>> & {
    io: "input";
};
export declare class UpdateUserDto extends UpdateUserDto_base {
}
export {};
