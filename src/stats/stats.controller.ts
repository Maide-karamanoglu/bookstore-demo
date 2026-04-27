import { Controller, Get } from '@nestjs/common';
import { StatsService, RevenueData } from './stats.service';

@Controller('stats')
export class StatsController {
  constructor(private readonly statsService: StatsService) {}

  @Get('revenue')
  getRevenueByDay(): RevenueData[] {
    return this.statsService.getRevenueByDay();
  }
}