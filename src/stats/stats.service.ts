import { Injectable } from '@nestjs/common';
import { OrdersService } from '../orders/orders.service';

export interface RevenueData {
  day: number;
  revenue: number;
}

@Injectable()
export class StatsService {
  constructor(private readonly ordersService: OrdersService) {}

  getRevenueByDay(): RevenueData[] {
    const orders = this.ordersService.getOrders();
    
    if (orders.length === 0) {
      return [];
    }

    // Sort orders by creation date
    const sortedOrders = [...orders].sort(
      (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    );

    // Calculate cumulative revenue
    let cumulativeRevenue = 0;
    const revenueData: RevenueData[] = sortedOrders.map((order, index) => {
      cumulativeRevenue += order.total;
      return {
        day: index + 1,
        revenue: parseFloat(cumulativeRevenue.toFixed(2)),
      };
    });

    return revenueData;
  }
}