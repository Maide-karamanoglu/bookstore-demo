import { Controller, Get, Post, Param, ParseIntPipe } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { Order } from './order.model';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  createOrder(): Order {
    return this.ordersService.createOrder();
  }

  @Get()
  getOrders(): Order[] {
    return this.ordersService.getOrders();
  }

  @Get(':id')
  getOrder(@Param('id', ParseIntPipe) id: number): Order | undefined {
    return this.ordersService.getOrder(id);
  }
}