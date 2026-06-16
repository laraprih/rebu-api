import { CreateUserUseCase } from "../../src/application/usecases/CreateUserUseCase";

class InMemoryUserRepository {
  items: any[] = [];
  async create(data: any) {
    const e = { id: String(this.items.length + 1), createdAt: new Date(),
      updatedAt: new Date(), deletedAt: null, ...data };
    this.items.push(e);
    return e;
  }
  async findById(id: string) { return this.items.find((i) => i.id === id) ?? null; }
}

describe("CreateUserUseCase", () => {
  it("persiste via repositório injetado (IoC)", async () => {
    const repo = new InMemoryUserRepository();
    const useCase = new CreateUserUseCase(repo as any);
    const out = await useCase.execute({ f088080277: "x" } as any);
    expect(out.id).toBeDefined();
    expect(repo.items).toHaveLength(1);
  });
});
