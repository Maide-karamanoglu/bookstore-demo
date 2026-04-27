import { Product } from './product.model';
export declare class ProductsService {
    private products;
    findAll(): Product[];
    findOne(id: number): Product | undefined;
    addProduct(product: Product): void;
    clearAll(): void;
}
