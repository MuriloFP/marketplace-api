"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductsService = void 0;
const common_1 = require("@nestjs/common");
const crypto_1 = require("crypto");
const prisma_service_1 = require("../prisma/prisma.service");
let ProductsService = class ProductsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(userId, data) {
        const category = await this.prisma.category.findUnique({
            where: { id: data.categoryId },
        });
        if (!category) {
            throw new common_1.NotFoundException('Categoria não encontrada');
        }
        if (data.attachmentsIds) {
            const attachments = await this.prisma.attachment.findMany({
                where: { id: { in: data.attachmentsIds } },
            });
            if (attachments.length !== data.attachmentsIds.length) {
                throw new common_1.NotFoundException('Uma ou mais imagens não foram encontradas');
            }
        }
        const product = await this.prisma.product.create({
            data: {
                id: (0, crypto_1.randomUUID)(),
                title: data.title,
                description: data.description,
                priceInCents: data.priceInCents,
                status: 'AVAILABLE',
                categoryId: data.categoryId,
                ownerId: userId,
                attachments: data.attachmentsIds
                    ? {
                        connect: data.attachmentsIds.map((id) => ({ id })),
                    }
                    : undefined,
            },
            include: {
                category: true,
                owner: {
                    select: {
                        id: true,
                        name: true,
                        phone: true,
                        avatar: true,
                    },
                },
                attachments: true,
            },
        });
        return product;
    }
    async update(userId, productId, data) {
        const product = await this.prisma.product.findUnique({
            where: { id: productId },
        });
        if (!product) {
            throw new common_1.NotFoundException('Produto não encontrado');
        }
        if (product.ownerId !== userId) {
            throw new common_1.ForbiddenException('Você não pode editar produtos de outros usuários');
        }
        if (product.status === 'SOLD') {
            throw new common_1.ConflictException('Não é possível editar produtos vendidos');
        }
        if (data.categoryId) {
            const category = await this.prisma.category.findUnique({
                where: { id: data.categoryId },
            });
            if (!category) {
                throw new common_1.NotFoundException('Categoria não encontrada');
            }
        }
        if (data.attachmentsIds) {
            const attachments = await this.prisma.attachment.findMany({
                where: { id: { in: data.attachmentsIds } },
            });
            if (attachments.length !== data.attachmentsIds.length) {
                throw new common_1.NotFoundException('Uma ou mais imagens não foram encontradas');
            }
        }
        const updatedProduct = await this.prisma.product.update({
            where: { id: productId },
            data: {
                title: data.title,
                description: data.description,
                priceInCents: data.priceInCents,
                categoryId: data.categoryId,
                attachments: data.attachmentsIds
                    ? {
                        set: [],
                        connect: data.attachmentsIds.map((id) => ({ id })),
                    }
                    : undefined,
            },
            include: {
                category: true,
                owner: {
                    select: {
                        id: true,
                        name: true,
                        phone: true,
                        avatar: true,
                    },
                },
                attachments: true,
            },
        });
        return updatedProduct;
    }
    async findById(id) {
        const product = await this.prisma.product.findUnique({
            where: { id },
            include: {
                category: true,
                owner: {
                    select: {
                        id: true,
                        name: true,
                        phone: true,
                        avatar: true,
                    },
                },
                attachments: true,
                _count: {
                    select: {
                        views: true,
                    },
                },
            },
        });
        if (!product) {
            throw new common_1.NotFoundException('Produto não encontrado');
        }
        const { _count, ...productData } = product;
        return {
            ...productData,
            viewsCount: _count.views,
        };
    }
    async findAll(params) {
        const { status, search, page = 1, limit = 10 } = params;
        const where = {};
        if (status) {
            where.status = status.toUpperCase();
        }
        if (search) {
            where.OR = [
                { title: { contains: search } },
                { description: { contains: search } },
            ];
        }
        const [products, total] = await Promise.all([
            this.prisma.product.findMany({
                where,
                skip: (page - 1) * limit,
                take: limit,
                orderBy: { createdAt: 'desc' },
                include: {
                    category: true,
                    owner: {
                        select: {
                            id: true,
                            name: true,
                            phone: true,
                            avatar: true,
                        },
                    },
                    attachments: true,
                },
            }),
            this.prisma.product.count({ where }),
        ]);
        return {
            products,
            meta: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
            },
        };
    }
    async findByUserId(userId, params) {
        const { status, search } = params;
        const user = await this.prisma.user.findUnique({
            where: { id: userId },
        });
        if (!user) {
            throw new common_1.NotFoundException('Usuário não encontrado');
        }
        const where = {
            ownerId: userId,
        };
        if (status) {
            where.status = status.toUpperCase();
        }
        if (search) {
            where.OR = [
                { title: { contains: search } },
                { description: { contains: search } },
            ];
        }
        const products = await this.prisma.product.findMany({
            where,
            orderBy: { createdAt: 'desc' },
            include: {
                category: true,
                owner: {
                    select: {
                        id: true,
                        name: true,
                        phone: true,
                        avatar: true,
                    },
                },
                attachments: true,
            },
        });
        return products;
    }
    async changeStatus(userId, productId, data) {
        const product = await this.prisma.product.findUnique({
            where: { id: productId },
        });
        if (!product) {
            throw new common_1.NotFoundException('Produto não encontrado');
        }
        if (product.ownerId !== userId) {
            throw new common_1.ForbiddenException('Você não pode alterar o status de produtos de outros usuários');
        }
        const newStatus = data.status.toUpperCase();
        if (product.status === 'SOLD' && newStatus === 'CANCELLED') {
            throw new common_1.ConflictException('Não é possível cancelar um produto vendido');
        }
        if (product.status === 'CANCELLED' && newStatus === 'SOLD') {
            throw new common_1.ConflictException('Não é possível marcar como vendido um produto cancelado');
        }
        const updatedProduct = await this.prisma.product.update({
            where: { id: productId },
            data: { status: newStatus },
            include: {
                category: true,
                owner: {
                    select: {
                        id: true,
                        name: true,
                        phone: true,
                        avatar: true,
                    },
                },
                attachments: true,
            },
        });
        return updatedProduct;
    }
    async registerView(productId, viewerId) {
        const product = await this.prisma.product.findUnique({
            where: { id: productId },
        });
        if (!product) {
            throw new common_1.NotFoundException('Produto não encontrado');
        }
        const viewer = await this.prisma.user.findUnique({
            where: { id: viewerId },
        });
        if (!viewer) {
            throw new common_1.NotFoundException('Usuário não encontrado');
        }
        if (product.ownerId === viewerId) {
            throw new common_1.BadRequestException('O dono do produto não pode registrar visualização');
        }
        const existingView = await this.prisma.view.findUnique({
            where: {
                viewerId_productId: {
                    viewerId,
                    productId,
                },
            },
        });
        if (existingView) {
            throw new common_1.ConflictException('Visualização já registrada');
        }
        const view = await this.prisma.view.create({
            data: {
                id: (0, crypto_1.randomUUID)(),
                viewerId,
                productId,
            },
        });
        return view;
    }
};
exports.ProductsService = ProductsService;
exports.ProductsService = ProductsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ProductsService);
//# sourceMappingURL=products.service.js.map