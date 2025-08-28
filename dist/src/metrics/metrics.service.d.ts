import { PrismaService } from '../prisma/prisma.service';
export declare class MetricsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getUserMetrics(userId: string): Promise<{
        sold: number;
        available: number;
        views: number;
        viewsPerDay: {
            date: string;
            views: number;
        }[];
    }>;
    getProductViews(productId: string): Promise<{
        date: string;
        views: number;
    }[]>;
    private getViewsPerDay;
}
