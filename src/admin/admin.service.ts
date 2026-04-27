import { Injectable } from '@nestjs/common';
import { ProductsService } from '../products/products.service';
import { CartService } from '../cart/cart.service';
import { OrdersService } from '../orders/orders.service';

interface FakeBook {
  title: string;
  author: string;
}

@Injectable()
export class AdminService {
  private idCounter = 1;

  private readonly fakeBooks: FakeBook[] = [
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

  constructor(
    private readonly productsService: ProductsService,
    private readonly cartService: CartService,
    private readonly ordersService: OrdersService,
  ) {}

  generateProducts(): { count: number } {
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

  hardReset(): { message: string } {
    this.productsService.clearAll();
    this.cartService.clearCart();
    this.ordersService.clearAll();
    
    return { message: 'All data has been reset' };
  }
}