import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
export declare class AuthService {
    private readonly prisma;
    private readonly jwtService;
    private readonly configService;
    constructor(prisma: PrismaService, jwtService: JwtService, configService: ConfigService);
    register(data: RegisterDto): Promise<{
        user: {
            id: string;
            name: string;
            email: string;
            phone: string;
        };
        token: string;
    }>;
    login(data: LoginDto): Promise<{
        user: {
            id: string;
            name: string;
            email: string;
            phone: string;
            avatarId: string | null;
        };
        token: string;
    }>;
    private createToken;
}
