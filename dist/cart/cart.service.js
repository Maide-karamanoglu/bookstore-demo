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
exports.CartService = void 0;
const common_1 = require("@nestjs/common");
const products_service_1 = require("../products/products.service");
let CartService = class CartService {
    constructor(productsService) {
        this.productsService = productsService;
        this.cart = [];
    }
    getCart() {
        return this.cart;
    }
    addToCart(productId) {
        const product = this.productsService.findOne(productId);
        if (!product) {
            throw new common_1.NotFoundException(`Product with ID ${productId} not found`);
        }
        const existingItem = this.cart.find(item => item.product.id === productId);
        if (existingItem) {
            existingItem.quantity += 1;
            return existingItem;
        }
        const newItem = { product, quantity: 1 };
        this.cart.push(newItem);
        return newItem;
    }
    removeFromCart(productId) {
        const index = this.cart.findIndex(item => item.product.id === productId);
        if (index !== -1) {
            this.cart.splice(index, 1);
        }
    }
    clearCart() {
        this.cart = [];
    }
    getCartTotal() {
        return this.cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
    }
    getCartItems() {
        return this.cart;
    }
};
exports.CartService = CartService;
exports.CartService = CartService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [products_service_1.ProductsService])
], CartService);
//# sourceMappingURL=cart.service.js.map