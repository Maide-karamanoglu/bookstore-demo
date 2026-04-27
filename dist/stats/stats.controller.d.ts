import { StatsService, RevenueData } from './stats.service';
export declare class StatsController {
    private readonly statsService;
    constructor(statsService: StatsService);
    getRevenueByDay(): RevenueData[];
}
