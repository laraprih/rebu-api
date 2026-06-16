import express, { Request, Response } from "express";

import { CreateUserUseCase } from "../src/application/usecases/CreateUserUseCase";
import { UserMemoryRepository } from "../src/infra/memory/UserMemoryRepository";
import { CreateProductUseCase } from "../src/application/usecases/CreateProductUseCase";
import { ProductMemoryRepository } from "../src/infra/memory/ProductMemoryRepository";
import { CreateTransactionUseCase } from "../src/application/usecases/CreateTransactionUseCase";
import { TransactionMemoryRepository } from "../src/infra/memory/TransactionMemoryRepository";
import { CreateProfileUseCase } from "../src/application/usecases/CreateProfileUseCase";
import { ProfileMemoryRepository } from "../src/infra/memory/ProfileMemoryRepository";

const app = express();
app.use(express.json());

app.get("/", (_req: Request, res: Response) => res.json({ name: "rebu-api", ok: true }));
app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));

// User
app.post("/actions", async (req: Request, res: Response) => {
  try {
    const useCase = new CreateUserUseCase(new UserMemoryRepository());
    const out = await useCase.execute(req.body);
    res.status(201).json(out);
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
});

// Product
app.post("/product", async (req: Request, res: Response) => {
  try {
    const useCase = new CreateProductUseCase(new ProductMemoryRepository());
    const out = await useCase.execute(req.body);
    res.status(201).json(out);
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
});

// Transaction
app.post("/transaction", async (req: Request, res: Response) => {
  try {
    const useCase = new CreateTransactionUseCase(new TransactionMemoryRepository());
    const out = await useCase.execute(req.body);
    res.status(201).json(out);
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
});

// Profile
app.post("/profile", async (req: Request, res: Response) => {
  try {
    const useCase = new CreateProfileUseCase(new ProfileMemoryRepository());
    const out = await useCase.execute(req.body);
    res.status(201).json(out);
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
});

// Vercel usa o app exportado como handler serverless; localmente, escuta a porta.
if (!process.env.VERCEL) {
  const port = Number(process.env.PORT) || 3000;
  app.listen(port, () => console.log(`rebu-api on :${port}`));
}

export default app;
