import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { randomUUID } from 'crypto';
import { PrismaService } from '../prisma/prisma.service';
import { ChangeStatusDto } from './dto/change-status.dto';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, data: CreateProductDto) {
    const category = await this.prisma.category.findUnique({
      where: { id: data.categoryId },
    });

    if (!category) {
      throw new NotFoundException('Categoria não encontrada');
    }

    if (data.attachmentsIds) {
      const attachments = await this.prisma.attachment.findMany({
        where: { id: { in: data.attachmentsIds } },
      });

      if (attachments.length !== data.attachmentsIds.length) {
        throw new NotFoundException('Uma ou mais imagens não foram encontradas');
      }
    }

    const product = await this.prisma.product.create({
      data: {
        id: randomUUID(),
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

  async update(userId: string, productId: string, data: UpdateProductDto) {
    const product = await this.prisma.product.findUnique({
      where: { id: productId },
    });

    if (!product) {
      throw new NotFoundException('Produto não encontrado');
    }

    if (product.ownerId !== userId) {
      throw new ForbiddenException('Você não pode editar produtos de outros usuários');
    }

    if (product.status === 'SOLD') {
      throw new ConflictException('Não é possível editar produtos vendidos');
    }

    if (data.categoryId) {
      const category = await this.prisma.category.findUnique({
        where: { id: data.categoryId },
      });

      if (!category) {
        throw new NotFoundException('Categoria não encontrada');
      }
    }

    if (data.attachmentsIds) {
      const attachments = await this.prisma.attachment.findMany({
        where: { id: { in: data.attachmentsIds } },
      });

      if (attachments.length !== data.attachmentsIds.length) {
        throw new NotFoundException('Uma ou mais imagens não foram encontradas');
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

  async findById(id: string) {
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
      throw new NotFoundException('Produto não encontrado');
    }

    const { _count, ...productData } = product;

    return {
      ...productData,
      viewsCount: _count.views,
    };
  }

  async findAll(params: {
    status?: string;
    search?: string;
    page?: number;
    limit?: number;
  }) {
    const { status, search, page = 1, limit = 10 } = params;

    const where: Prisma.ProductWhereInput = {};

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

  async findByUserId(
    userId: string,
    params: {
      status?: string;
      search?: string;
    },
  ) {
    const { status, search } = params;

    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('Usuário não encontrado');
    }

    const where: Prisma.ProductWhereInput = {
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

  async changeStatus(
    userId: string,
    productId: string,
    data: ChangeStatusDto,
  ) {
    const product = await this.prisma.product.findUnique({
      where: { id: productId },
    });

    if (!product) {
      throw new NotFoundException('Produto não encontrado');
    }

    if (product.ownerId !== userId) {
      throw new ForbiddenException('Você não pode alterar o status de produtos de outros usuários');
    }

    const newStatus = data.status.toUpperCase();

    if (product.status === 'SOLD' && newStatus === 'CANCELLED') {
      throw new ConflictException('Não é possível cancelar um produto vendido');
    }

    if (product.status === 'CANCELLED' && newStatus === 'SOLD') {
      throw new ConflictException('Não é possível marcar como vendido um produto cancelado');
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

  async registerView(productId: string, viewerId: string) {
    const product = await this.prisma.product.findUnique({
      where: { id: productId },
    });

    if (!product) {
      throw new NotFoundException('Produto não encontrado');
    }

    const viewer = await this.prisma.user.findUnique({
      where: { id: viewerId },
    });

    if (!viewer) {
      throw new NotFoundException('Usuário não encontrado');
    }

    if (product.ownerId === viewerId) {
      throw new BadRequestException('O dono do produto não pode registrar visualização');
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
      throw new ConflictException('Visualização já registrada');
    }

    const view = await this.prisma.view.create({
      data: {
        id: randomUUID(),
        viewerId,
        productId,
      },
    });

    return view;
  }
}