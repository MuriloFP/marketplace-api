import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Put,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import type { Request } from 'express';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ChangeStatusDto } from './dto/change-status.dto';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { ProductsService } from './products.service';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  async create(@Req() request: Request, @Body() data: CreateProductDto) {
    const userId = (request.user as any).id;
    return this.productsService.create(userId, data);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard)
  async update(
    @Req() request: Request,
    @Param('id') id: string,
    @Body() data: UpdateProductDto,
  ) {
    const userId = (request.user as any).id;
    return this.productsService.update(userId, id, data);
  }

  @Get()
  async findAll(
    @Query('status') status?: string,
    @Query('search') search?: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    return this.productsService.findAll({
      status,
      search,
      page: page ? parseInt(page) : undefined,
      limit: limit ? parseInt(limit) : undefined,
    });
  }

  @Get(':id')
  async findById(@Param('id') id: string) {
    return this.productsService.findById(id);
  }

  @Patch(':id/status')
  @UseGuards(JwtAuthGuard)
  async changeStatus(
    @Req() request: Request,
    @Param('id') id: string,
    @Body() data: ChangeStatusDto,
  ) {
    const userId = (request.user as any).id;
    return this.productsService.changeStatus(userId, id, data);
  }

  @Post(':id/views')
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.NO_CONTENT)
  async registerView(@Req() request: Request, @Param('id') id: string) {
    const viewerId = (request.user as any).id;
    await this.productsService.registerView(id, viewerId);
  }
}

@Controller('users/:userId/products')
export class UserProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  async findByUserId(
    @Param('userId') userId: string,
    @Query('status') status?: string,
    @Query('search') search?: string,
  ) {
    return this.productsService.findByUserId(userId, { status, search });
  }
}