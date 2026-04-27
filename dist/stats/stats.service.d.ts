import { OrdersService } from '../orders/orders.service';
export interface RevenueData {
    day: number;
    revenue: number;
}
export declare class StatsService {
    private readonly ordersService;
    constructor(ordersService: OrdersService);
    getRevenueByDay(): RevenueData[];
}
