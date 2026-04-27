import { OrdersService } from './orders.service';
import { Order } from './order.model';
export declare class OrdersController {
    private readonly ordersService;
    constructor(ordersService: OrdersService);
    createOrder(): Order;
    getOrders(): Order[];
    getOrder(id: number): Order | undefined;
}
