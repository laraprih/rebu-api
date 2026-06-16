import { Transaction } from "../entities/Transaction";
import { TransactionInput } from "../../application/dtos/TransactionInput";

// Porta (IoC): a aplicação depende desta interface, nunca da infra.
export interface TransactionRepository {
  create(data: TransactionInput): Promise<Transaction>;
  findById(id: string): Promise<Transaction | null>;
}
