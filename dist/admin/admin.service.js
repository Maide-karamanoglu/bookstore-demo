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
exports.AdminService = void 0;
const common_1 = require("@nestjs/common");
const products_service_1 = require("../products/products.service");
const cart_service_1 = require("../cart/cart.service");
const orders_service_1 = require("../orders/orders.service");
let AdminService = class AdminService {
    constructor(productsService, cartService, ordersService) {
        this.productsService = productsService;
        this.cartService = cartService;
        this.ordersService = ordersService;
        this.idCounter = 1;
        this.fakeBooks = [
            { title: 'The Great Gatsby', author: 'F. Scott Fitzgerald' },
            { title: '1984', author: 'George Orwell' },
            { title: 'To Kill a Mockingbird', author: 'Harper Lee' },
            { title: 'Pride and Prejudice', author: 'Jane Austen' },
            { title: 'The Catcher in the Rye', author: 'J.D. Salinger' },
            { title: 'Harry Potter and the Sorcerer\'s Stone', author: 'J.K. Rowling' },
            { title: 'The Lord of the Rings', author: 'J.R.R. Tolkien' },
            { title: 'Animal Farm', author: 'George Orwell' },
            { title: 'Brave New World', author: 'Aldous Huxley' },
            { title: 'The Hobbit', author: 'J.R.R. Tolkien' },
            { title: 'Fahrenheit 451', author: 'Ray Bradbury' },
            { title: 'Jane Eyre', author: 'Charlotte Brontë' },
            { title: 'Wuthering Heights', author: 'Emily Brontë' },
            { title: 'The Odyssey', author: 'Homer' },
            { title: 'Crime and Punishment', author: 'Fyodor Dostoevsky' },
            { title: 'War and Peace', author: 'Leo Tolstoy' },
            { title: 'The Brothers Karamazov', author: 'Fyodor Dostoevsky' },
            { title: 'Anna Karenina', author: 'Leo Tolstoy' },
            { title: 'Don Quixote', author: 'Miguel de Cervantes' },
            { title: 'The Count of Monte Cristo', author: 'Alexandre Dumas' },
            { title: 'Les Misérables', author: 'Victor Hugo' },
            { title: 'The Picture of Dorian Gray', author: 'Oscar Wilde' },
            { title: 'Dracula', author: 'Bram Stoker' },
            { title: 'Frankenstein', author: 'Mary Shelley' },
            { title: 'The Secret Garden', author: 'Frances Hodgson Burnett' },
        ];
    }
    generateProducts() {
        const products = this.fakeBooks.map(book => ({
            id: this.idCounter++,
            title: book.title,
            author: book.author,
            price: parseFloat((Math.random() * 30 + 5).toFixed(2)),
            image: `https://picsum.photos/seed/${book.title.replace(/[^a-zA-Z]/g, '')}/150/200`,
        }));
        products.forEach(p => this.productsService.addProduct(p));
        return { count: products.length };
    }
    hardReset() {
        this.productsService.clearAll();
        this.cartService.clearCart();
        this.ordersService.clearAll();
        return { message: 'All data has been reset' };
    }
};
exports.AdminService = AdminService;
exports.AdminService = AdminService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [products_service_1.ProductsService,
        cart_service_1.CartService,
        orders_service_1.OrdersService])
], AdminService);
//# sourceMappingURL=admin.service.js.map