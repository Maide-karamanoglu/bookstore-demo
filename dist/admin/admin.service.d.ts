import { ProductsService } from '../products/products.service';
import { CartService } from '../cart/cart.service';
import { OrdersService } from '../orders/orders.service';
export declare class AdminService {
    private readonly productsService;
    private readonly cartService;
    private readonly ordersService;
    private idCounter;
    private readonly fakeBooks;
    constructor(productsService: ProductsService, cartService: CartService, ordersService: OrdersService);
    generateProducts(): {
        count: number;
    };
    hardReset(): {
        message: string;
    };
}
