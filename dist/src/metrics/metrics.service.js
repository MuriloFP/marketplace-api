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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MetricsService = void 0;
const common_1 = require("@nestjs/common");
const dayjs_1 = __importDefault(require("dayjs"));
const prisma_service_1 = require("../prisma/prisma.service");
let MetricsService = class MetricsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getUserMetrics(userId) {
        const user = await this.prisma.user.findUnique({
            where: { id: userId },
        });
        if (!user) {
            throw new common_1.NotFoundException('Usuário não encontrado');
        }
        const thirtyDaysAgo = (0, dayjs_1.default)().subtract(30, 'days').toDate();
        const [soldProductsCount, availableProductsCount, totalViews, viewsPerDay,] = await Promise.all([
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
    async getProductViews(productId) {
        const product = await this.prisma.product.findUnique({
            where: { id: productId },
        });
        if (!product) {
            throw new common_1.NotFoundException('Produto não encontrado');
        }
        const sevenDaysAgo = (0, dayjs_1.default)().subtract(7, 'days').toDate();
        const views = await this.prisma.view.groupBy({
            by: ['createdAt'],
            where: {
                productId,
                createdAt: { gte: sevenDaysAgo },
            },
            _count: true,
        });
        const viewsPerDay = [];
        for (let i = 6; i >= 0; i--) {
            const date = (0, dayjs_1.default)().subtract(i, 'days').format('YYYY-MM-DD');
            const dayViews = views.filter((v) => (0, dayjs_1.default)(v.createdAt).format('YYYY-MM-DD') === date);
            viewsPerDay.push({
                date,
                views: dayViews.reduce((sum, v) => sum + v._count, 0),
            });
        }
        return viewsPerDay;
    }
    async getViewsPerDay(userId) {
        const thirtyDaysAgo = (0, dayjs_1.default)().subtract(30, 'days').toDate();
        const views = await this.prisma.$queryRaw `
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
        const viewsPerDay = [];
        for (let i = 29; i >= 0; i--) {
            const date = (0, dayjs_1.default)().subtract(i, 'days').format('YYYY-MM-DD');
            const dayView = views.find((v) => v.date === date);
            viewsPerDay.push({
                date,
                views: dayView ? Number(dayView.count) : 0,
            });
        }
        return viewsPerDay;
    }
};
exports.MetricsService = MetricsService;
exports.MetricsService = MetricsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], MetricsService);
//# sourceMappingURL=metrics.service.js.map