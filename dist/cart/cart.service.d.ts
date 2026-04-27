import { CartItem } from './cart-item.model';
import { ProductsService } from '../products/products.service';
export declare class CartService {
    private readonly productsService;
    private cart;
    constructor(productsService: ProductsService);
    getCart(): CartItem[];
    addToCart(productId: number): CartItem;
    removeFromCart(productId: number): void;
    clearCart(): void;
    getCartTotal(): number;
    getCartItems(): CartItem[];
}
