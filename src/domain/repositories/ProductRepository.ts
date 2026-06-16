import { Product } from "../entities/Product";
import { ProductInput } from "../../application/dtos/ProductInput";

// Porta (IoC): a aplicação depende desta interface, nunca da infra.
export interface ProductRepository {
  create(data: ProductInput): Promise<Product>;
  findById(id: string): Promise<Product | null>;
}
