import type { Request } from 'express';
import { MetricsService } from './metrics.service';
export declare class MetricsController {
    private readonly metricsService;
    constructor(metricsService: MetricsService);
    getUserMetrics(request: Request): Promise<{
        sold: number;
        available: number;
        views: number;
        viewsPerDay: {
            date: string;
            views: number;
        }[];
    }>;
    getProductViews(id: string): Promise<{
        date: string;
        views: number;
    }[]>;
}
