import { CartService } from './cart.service';
import { CartItem } from './cart-item.model';
export declare class CartController {
    private readonly cartService;
    constructor(cartService: CartService);
    getCart(): CartItem[];
    addToCart(productId: number): CartItem;
    removeFromCart(productId: number): void;
    clearCart(): void;
}
