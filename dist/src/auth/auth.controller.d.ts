import type { Request, Response } from 'express';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(data: RegisterDto, response: Response): Promise<{
        id: string;
        name: string;
        email: string;
        phone: string;
    }>;
    login(data: LoginDto, response: Response): Promise<{
        id: string;
        name: string;
        email: string;
        phone: string;
        avatarId: string | null;
    }>;
    logout(response: Response): Promise<void>;
    getMe(request: Request): Promise<Express.User | undefined>;
}
