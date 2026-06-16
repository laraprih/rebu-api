import { CreateProfileUseCase } from "../../src/application/usecases/CreateProfileUseCase";

class InMemoryProfileRepository {
  items: any[] = [];
  async create(data: any) {
    const e = { id: String(this.items.length + 1), createdAt: new Date(),
      updatedAt: new Date(), deletedAt: null, ...data };
    this.items.push(e);
    return e;
  }
  async findById(id: string) { return this.items.find((i) => i.id === id) ?? null; }
}

describe("CreateProfileUseCase", () => {
  it("persiste via repositório injetado (IoC)", async () => {
    const repo = new InMemoryProfileRepository();
    const useCase = new CreateProfileUseCase(repo as any);
    const out = await useCase.execute({ tallas: "x" } as any);
    expect(out.id).toBeDefined();
    expect(repo.items).toHaveLength(1);
  });
});
