import { PrismaService } from '../prisma/prisma.service';
import { ChangeStatusDto } from './dto/change-status.dto';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
export declare class ProductsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(userId: string, data: CreateProductDto): Promise<{
        category: {
            id: string;
            slug: string;
            title: string;
        };
        owner: {
            id: string;
            name: string;
            phone: string;
            avatar: {
                id: string;
                path: string;
            } | null;
        };
        attachments: {
            id: string;
            path: string;
        }[];
    } & {
        id: string;
        title: string;
        ownerId: string;
        status: string;
        description: string;
        priceInCents: number;
        categoryId: string;
        createdAt: Date;
    }>;
    update(userId: string, productId: string, data: UpdateProductDto): Promise<{
        category: {
            id: string;
            slug: string;
            title: string;
        };
        owner: {
            id: string;
            name: string;
            phone: string;
            avatar: {
                id: string;
                path: string;
            } | null;
        };
        attachments: {
            id: string;
            path: string;
        }[];
    } & {
        id: string;
        title: string;
        ownerId: string;
        status: string;
        description: string;
        priceInCents: number;
        categoryId: string;
        createdAt: Date;
    }>;
    findById(id: string): Promise<{
        viewsCount: number;
        category: {
            id: string;
            slug: string;
            title: string;
        };
        owner: {
            id: string;
            name: string;
            phone: string;
            avatar: {
                id: string;
                path: string;
            } | null;
        };
        attachments: {
            id: string;
            path: string;
        }[];
        id: string;
        title: string;
        ownerId: string;
        status: string;
        description: string;
        priceInCents: number;
        categoryId: string;
        createdAt: Date;
    }>;
    findAll(params: {
        status?: string;
        search?: string;
        page?: number;
        limit?: number;
    }): Promise<{
        products: ({
            category: {
                id: string;
                slug: string;
                title: string;
            };
            owner: {
                id: string;
                name: string;
                phone: string;
                avatar: {
                    id: string;
                    path: string;
                } | null;
            };
            attachments: {
                id: string;
                path: string;
            }[];
        } & {
            id: string;
            title: string;
            ownerId: string;
            status: string;
            description: string;
            priceInCents: number;
            categoryId: string;
            createdAt: Date;
        })[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    }>;
    findByUserId(userId: string, params: {
        status?: string;
        search?: string;
    }): Promise<({
        category: {
            id: string;
            slug: string;
            title: string;
        };
        owner: {
            id: string;
            name: string;
            phone: string;
            avatar: {
                id: string;
                path: string;
            } | null;
        };
        attachments: {
            id: string;
            path: string;
        }[];
    } & {
        id: string;
        title: string;
        ownerId: string;
        status: string;
        description: string;
        priceInCents: number;
        categoryId: string;
        createdAt: Date;
    })[]>;
    changeStatus(userId: string, productId: string, data: ChangeStatusDto): Promise<{
        category: {
            id: string;
            slug: string;
            title: string;
        };
        owner: {
            id: string;
            name: string;
            phone: string;
            avatar: {
                id: string;
                path: string;
            } | null;
        };
        attachments: {
            id: string;
            path: string;
        }[];
    } & {
        id: string;
        title: string;
        ownerId: string;
        status: string;
        description: string;
        priceInCents: number;
        categoryId: string;
        createdAt: Date;
    }>;
    registerView(productId: string, viewerId: string): Promise<{
        id: string;
        createdAt: Date;
        viewerId: string;
        productId: string;
    }>;
}
