import { Injectable } from '@nestjs/common';
import { Product } from './product.model';

@Injectable()
export class ProductsService {
  private products: Product[] = [
    { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', price: 15.99, image: 'https://via.placeholder.com/150' },
    { id: 2, title: '1984', author: 'George Orwell', price: 12.99, image: 'https://via.placeholder.com/150' },
    { id: 3, title: 'To Kill a Mockingbird', author: 'Harper Lee', price: 14.99, image: 'https://via.placeholder.com/150' },
    { id: 4, title: 'Pride and Prejudice', author: 'Jane Austen', price: 11.99, image: 'https://via.placeholder.com/150' },
    { id: 5, title: 'The Catcher in the Rye', author: 'J.D. Salinger', price: 13.99, image: 'https://via.placeholder.com/150' },
  ];

  findAll(): Product[] {
    return this.products;
  }

  findOne(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }

  addProduct(product: Product): void {
    this.products.push(product);
  }

  clearAll(): void {
    this.products = [];
  }
}