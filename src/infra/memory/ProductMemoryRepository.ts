import { Product } from "../../domain/entities/Product";
import { ProductRepository } from "../../domain/repositories/ProductRepository";
import { ProductInput } from "../../application/dtos/ProductInput";

// Repositório em memória (IoC): a API sobe sem banco; troque por Prisma depois.
export class ProductMemoryRepository implements ProductRepository {
  private items: Product[] = [];
  async create(data: ProductInput): Promise<Product> {
    const now = new Date();
    const entity = { id: String(this.items.length + 1), createdAt: now,
      updatedAt: now, deletedAt: null, ...(data as object) } as unknown as Product;
    this.items.push(entity);
    return entity;
  }
  async findById(id: string): Promise<Product | null> {
    return this.items.find((i) => (i as any).id === id) ?? null;
  }
}
