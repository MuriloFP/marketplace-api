import { z } from 'zod';
declare const RegisterDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    name: z.ZodString;
    email: z.ZodString;
    phone: z.ZodString;
    password: z.ZodString;
}, z.core.$strip>> & {
    io: "input";
};
export declare class RegisterDto extends RegisterDto_base {
}
export {};
