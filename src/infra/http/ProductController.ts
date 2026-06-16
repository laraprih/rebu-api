import { CreateProductUseCase } from "../../application/usecases/CreateProductUseCase";
import { ProductInput } from "../../application/dtos/ProductInput";

export class ProductController {
  constructor(private readonly createProduct: CreateProductUseCase) {}

  async handle(req: { body: ProductInput }) {
    return this.createProduct.execute(req.body);
  }
}
