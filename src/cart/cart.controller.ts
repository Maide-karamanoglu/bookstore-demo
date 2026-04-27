import { Controller, Get, Post, Delete, Param, ParseIntPipe, Body } from '@nestjs/common';
import { CartService } from './cart.service';
import { CartItem } from './cart-item.model';

@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Get()
  getCart(): CartItem[] {
    return this.cartService.getCart();
  }

  @Post(':id')
  addToCart(@Param('id', ParseIntPipe) productId: number): CartItem {
    return this.cartService.addToCart(productId);
  }

  @Delete(':id')
  removeFromCart(@Param('id', ParseIntPipe) productId: number): void {
    return this.cartService.removeFromCart(productId);
  }

  @Delete()
  clearCart(): void {
    return this.cartService.clearCart();
  }
}