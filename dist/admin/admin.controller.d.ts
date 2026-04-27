import { AdminService } from './admin.service';
export declare class AdminController {
    private readonly adminService;
    constructor(adminService: AdminService);
    generateProducts(): {
        count: number;
    };
    hardReset(): {
        message: string;
    };
}
