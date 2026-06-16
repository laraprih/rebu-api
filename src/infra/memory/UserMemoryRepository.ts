import { User } from "../../domain/entities/User";
import { UserRepository } from "../../domain/repositories/UserRepository";
import { UserInput } from "../../application/dtos/UserInput";

// Repositório em memória (IoC): a API sobe sem banco; troque por Prisma depois.
export class UserMemoryRepository implements UserRepository {
  private items: User[] = [];
  async create(data: UserInput): Promise<User> {
    const now = new Date();
    const entity = { id: String(this.items.length + 1), createdAt: now,
      updatedAt: now, deletedAt: null, ...(data as object) } as unknown as User;
    this.items.push(entity);
    return entity;
  }
  async findById(id: string): Promise<User | null> {
    return this.items.find((i) => (i as any).id === id) ?? null;
  }
}
