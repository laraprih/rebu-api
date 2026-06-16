import { Profile } from "../../domain/entities/Profile";
import { ProfileRepository } from "../../domain/repositories/ProfileRepository";
import { ProfileInput } from "../../application/dtos/ProfileInput";

// Repositório em memória (IoC): a API sobe sem banco; troque por Prisma depois.
export class ProfileMemoryRepository implements ProfileRepository {
  private items: Profile[] = [];
  async create(data: ProfileInput): Promise<Profile> {
    const now = new Date();
    const entity = { id: String(this.items.length + 1), createdAt: now,
      updatedAt: now, deletedAt: null, ...(data as object) } as unknown as Profile;
    this.items.push(entity);
    return entity;
  }
  async findById(id: string): Promise<Profile | null> {
    return this.items.find((i) => (i as any).id === id) ?? null;
  }
}
