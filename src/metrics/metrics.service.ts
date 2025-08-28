import { Injectable, NotFoundException } from '@nestjs/common';
import dayjs from 'dayjs';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MetricsService {
  constructor(private readonly prisma: PrismaService) {}

  async getUserMetrics(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('Usuário não encontrado');
    }

    const thirtyDaysAgo = dayjs().subtract(30, 'days').toDate();

    const [
      soldProductsCount,
      availableProductsCount,
      totalViews,
      viewsPerDay,
    ] = await Promise.all([
      this.prisma.product.count({
        where: {
          ownerId: userId,
          status: 'SOLD',
          createdAt: { gte: thirtyDaysAgo },
        },
      }),
      this.prisma.product.count({
        where: {
          ownerId: userId,
          status: 'AVAILABLE',
        },
      }),
      this.prisma.view.count({
        where: {
          product: { ownerId: userId },
          createdAt: { gte: thirtyDaysAgo },
        },
      }),
      this.getViewsPerDay(userId),
    ]);

    return {
      sold: soldProductsCount,
      available: availableProductsCount,
      views: totalViews,
      viewsPerDay,
    };
  }

  async getProductViews(productId: string) {
    const product = await this.prisma.product.findUnique({
      where: { id: productId },
    });

    if (!product) {
      throw new NotFoundException('Produto não encontrado');
    }

    const sevenDaysAgo = dayjs().subtract(7, 'days').toDate();

    const views = await this.prisma.view.groupBy({
      by: ['createdAt'],
      where: {
        productId,
        createdAt: { gte: sevenDaysAgo },
      },
      _count: true,
    });

    const viewsPerDay: Array<{ date: string; views: number }> = [];
    for (let i = 6; i >= 0; i--) {
      const date = dayjs().subtract(i, 'days').format('YYYY-MM-DD');
      const dayViews = views.filter(
        (v) => dayjs(v.createdAt).format('YYYY-MM-DD') === date,
      );

      viewsPerDay.push({
        date,
        views: dayViews.reduce((sum, v) => sum + v._count, 0),
      });
    }

    return viewsPerDay;
  }

  private async getViewsPerDay(userId: string) {
    const thirtyDaysAgo = dayjs().subtract(30, 'days').toDate();

    const views = await this.prisma.$queryRaw<
      Array<{ date: string; count: bigint }>
    >`
      SELECT 
        DATE(created_at) as date,
        COUNT(*) as count
      FROM views v
      JOIN products p ON v.product_id = p.id
      WHERE p.owner_id = ${userId}
        AND v.created_at >= ${thirtyDaysAgo}
      GROUP BY DATE(created_at)
      ORDER BY date DESC
    `;

    const viewsPerDay: Array<{ date: string; views: number }> = [];
    for (let i = 29; i >= 0; i--) {
      const date = dayjs().subtract(i, 'days').format('YYYY-MM-DD');
      const dayView = views.find((v) => v.date === date);

      viewsPerDay.push({
        date,
        views: dayView ? Number(dayView.count) : 0,
      });
    }

    return viewsPerDay;
  }
}