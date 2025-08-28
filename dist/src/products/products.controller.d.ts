import type { Request } from 'express';
import { ChangeStatusDto } from './dto/change-status.dto';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { ProductsService } from './products.service';
export declare class ProductsController {
    private readonly productsService;
    constructor(productsService: ProductsService);
    create(request: Request, data: CreateProductDto): Promise<{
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
    update(request: Request, id: string, data: UpdateProductDto): Promise<{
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
    findAll(status?: string, search?: string, page?: string, limit?: string): Promise<{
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
    changeStatus(request: Request, id: string, data: ChangeStatusDto): Promise<{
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
    registerView(request: Request, id: string): Promise<void>;
}
export declare class UserProductsController {
    private readonly productsService;
    constructor(productsService: ProductsService);
    findByUserId(userId: string, status?: string, search?: string): Promise<({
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
}
