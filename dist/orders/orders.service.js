"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdersService = void 0;
const common_1 = require("@nestjs/common");
const cart_service_1 = require("../cart/cart.service");
let OrdersService = class OrdersService {
    constructor(cartService) {
        this.cartService = cartService;
        this.orders = [];
        this.orderIdCounter = 1;
    }
    createOrder() {
        const cartItems = this.cartService.getCartItems();
        if (cartItems.length === 0) {
            throw new common_1.BadRequestException('Cart is empty');
        }
        const orderItems = cartItems.map(item => ({
            product: item.product,
            quantity: item.quantity,
            price: item.product.price * item.quantity,
        }));
        const total = orderItems.reduce((sum, item) => sum + item.price, 0);
        const order = {
            id: this.orderIdCounter++,
            items: orderItems,
            total,
            createdAt: new Date(),
        };
        this.orders.push(order);
        this.cartService.clearCart();
        return order;
    }
    getOrders() {
        return this.orders;
    }
    getOrder(id) {
        return this.orders.find(o => o.id === id);
    }
    clearAll() {
        this.orders = [];
        this.orderIdCounter = 1;
    }
};
exports.OrdersService = OrdersService;
exports.OrdersService = OrdersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [cart_service_1.CartService])
], OrdersService);
//# sourceMappingURL=orders.service.js.map