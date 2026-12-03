import { Controller, Get, Param, NotFoundException, UseFilters } from '@nestjs/common';
import { ProductService } from './product.service.js';
import { HttpExceptionFilter } from '../common/filter/http-exception/http-exception.filter.js';


@Controller('product')
@UseFilters(HttpExceptionFilter)
export class ProductController {
  constructor(private readonly productService: ProductService) { }

  @Get(':id')
  getUser(@Param('id') id: string) {
    throw new NotFoundException(
      'Product not found'
    );
  }
}
