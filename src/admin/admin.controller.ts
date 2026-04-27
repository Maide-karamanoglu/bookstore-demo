import { Controller, Post } from '@nestjs/common';
import { AdminService } from './admin.service';

@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Post('generate')
  generateProducts() {
    return this.adminService.generateProducts();
  }

  @Post('reset')
  hardReset() {
    return this.adminService.hardReset();
  }
}