import { Order } from './order.model';
import { CartService } from '../cart/cart.service';
export declare class OrdersService {
    private readonly cartService;
    private orders;
    private orderIdCounter;
    constructor(cartService: CartService);
    createOrder(): Order;
    getOrders(): Order[];
    getOrder(id: number): Order | undefined;
    clearAll(): void;
}
