import { Controller, Get, Param, Req, UseGuards } from '@nestjs/common';
import type { Request } from 'express';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { MetricsService } from './metrics.service';

@Controller('metrics')
export class MetricsController {
  constructor(private readonly metricsService: MetricsService) {}

  @Get()
  @UseGuards(JwtAuthGuard)
  async getUserMetrics(@Req() request: Request) {
    const userId = (request.user as any).id;
    return this.metricsService.getUserMetrics(userId);
  }

  @Get('products/:id/views')
  async getProductViews(@Param('id') id: string) {
    return this.metricsService.getProductViews(id);
  }
}