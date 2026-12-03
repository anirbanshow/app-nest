import {
  Controller,
  Get,
  Param,
  UnauthorizedException,
  ForbiddenException,
  NotFoundException,
  Body,
  ConflictException,
  Post,
  InternalServerErrorException
} from '@nestjs/common';
import { OrdersService } from './orders.service.js';
import { CreateOrderDto } from './dto/create-order.dto.js';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) { }


  @Get('check-orders')
  checkOrders() {
    const isAuth = false;

    if (!isAuth) {
      throw new UnauthorizedException('Please login to access this resource');
    }

    return {
      message: 'Orders fetched successfully',
    }
  }

  @Get('admin')
  getAdminOrders() {
    const isAdmin = false;

    if (!isAdmin) {
      throw new ForbiddenException('You are not authorized to access this resource');
    }

    return {
      message: 'Admin orders fetched successfully',
    }
  }

  @Get('server-error')
  serverError() {
    throw new InternalServerErrorException('Internal server error');
  }

  @Get(':id')
  getUserOrders(@Param('id') id: string) {
    const order = null;
    if (!order) {
      throw new NotFoundException('Order not found');
    }
    return {
      order,
      message: 'Orders fetched successfully',
    }
  }

  @Post('create')
  createOrder(@Body() createOrderDto: CreateOrderDto) {

    const existingOrder = true;

    if (existingOrder) {
      throw new ConflictException('Order already exists');
    }

    return {
      message: 'Order created successfully',
    }
  }
}
