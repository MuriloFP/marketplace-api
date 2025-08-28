import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { ProductsController, UserProductsController } from './products.controller';
import { ProductsService } from './products.service';

@Module({
  imports: [PrismaModule],
  controllers: [ProductsController, UserProductsController],
  providers: [ProductsService],
  exports: [ProductsService],
})
export class ProductsModule {}