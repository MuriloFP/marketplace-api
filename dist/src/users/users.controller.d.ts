import type { Request } from 'express';
import { UpdateUserDto } from './dto/update-user.dto';
import { UsersService } from './users.service';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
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
    update(request: Request, data: UpdateUserDto): Promise<{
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
