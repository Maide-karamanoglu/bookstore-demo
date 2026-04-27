import { Injectable, BadRequestException } from '@nestjs/common';
import { Order, OrderItem } from './order.model';
import { CartService } from '../cart/cart.service';

@Injectable()
export class OrdersService {
  private orders: Order[] = [];
  private orderIdCounter = 1;

  constructor(private readonly cartService: CartService) {}

  createOrder(): Order {
    const cartItems = this.cartService.getCartItems();
    
    if (cartItems.length === 0) {
      throw new BadRequestException('Cart is empty');
    }

    const orderItems: OrderItem[] = cartItems.map(item => ({
      product: item.product,
      quantity: item.quantity,
      price: item.product.price * item.quantity,
    }));

    const total = orderItems.reduce((sum, item) => sum + item.price, 0);

    const order: Order = {
      id: this.orderIdCounter++,
      items: orderItems,
      total,
      createdAt: new Date(),
    };

    this.orders.push(order);
    this.cartService.clearCart();

    return order;
  }

  getOrders(): Order[] {
    return this.orders;
  }

  getOrder(id: number): Order | undefined {
    return this.orders.find(o => o.id === id);
  }

  clearAll(): void {
    this.orders = [];
    this.orderIdCounter = 1;
  }
}