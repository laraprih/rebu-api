import { Product } from "../../domain/entities/Product";
import { ProductRepository } from "../../domain/repositories/ProductRepository";
import { ProductInput } from "../dtos/ProductInput";

export class CreateProductUseCase {
  constructor(private readonly repository: ProductRepository) {}

  async execute(input: ProductInput): Promise<Product> {
    // TODO(ne0dev:engineer): validações de negócio
    return this.repository.create(input);
  }
}
