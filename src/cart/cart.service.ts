import { Injectable, NotFoundException } from '@nestjs/common';
import { CartItem } from './cart-item.model';
import { ProductsService } from '../products/products.service';

@Injectable()
export class CartService {
  private cart: CartItem[] = [];

  constructor(private readonly productsService: ProductsService) {}

  getCart(): CartItem[] {
    return this.cart;
  }

  addToCart(productId: number): CartItem {
    const product = this.productsService.findOne(productId);
    if (!product) {
      throw new NotFoundException(`Product with ID ${productId} not found`);
    }

    const existingItem = this.cart.find(item => item.product.id === productId);
    if (existingItem) {
      existingItem.quantity += 1;
      return existingItem;
    }

    const newItem: CartItem = { product, quantity: 1 };
    this.cart.push(newItem);
    return newItem;
  }

  removeFromCart(productId: number): void {
    const index = this.cart.findIndex(item => item.product.id === productId);
    if (index !== -1) {
      this.cart.splice(index, 1);
    }
  }

  clearCart(): void {
    this.cart = [];
  }

  getCartTotal(): number {
    return this.cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  }

  getCartItems(): CartItem[] {
    return this.cart;
  }
}