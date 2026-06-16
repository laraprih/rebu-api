import { Transaction } from "../../domain/entities/Transaction";
import { TransactionRepository } from "../../domain/repositories/TransactionRepository";
import { TransactionInput } from "../../application/dtos/TransactionInput";

// Repositório em memória (IoC): a API sobe sem banco; troque por Prisma depois.
export class TransactionMemoryRepository implements TransactionRepository {
  private items: Transaction[] = [];
  async create(data: TransactionInput): Promise<Transaction> {
    const now = new Date();
    const entity = { id: String(this.items.length + 1), createdAt: now,
      updatedAt: now, deletedAt: null, ...(data as object) } as unknown as Transaction;
    this.items.push(entity);
    return entity;
  }
  async findById(id: string): Promise<Transaction | null> {
    return this.items.find((i) => (i as any).id === id) ?? null;
  }
}
