import { PrismaService } from '../prisma/prisma.service';
import { UpdateUserDto } from './dto/update-user.dto';
export declare class UsersService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findById(id: string): Promise<{
        id: string;
        name: string;
        email: string;
        phone: string;
        avatar: {
            id: string;
            path: string;
        } | null;
    }>;
    update(id: string, data: UpdateUserDto): Promise<{
        id: string;
        name: string;
        email: string;
        phone: string;
        avatar: {
            id: string;
            path: string;
        } | null;
    }>;
}
