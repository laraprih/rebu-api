import { Transaction } from "../../domain/entities/Transaction";
import { TransactionRepository } from "../../domain/repositories/TransactionRepository";
import { TransactionInput } from "../dtos/TransactionInput";

export class CreateTransactionUseCase {
  constructor(private readonly repository: TransactionRepository) {}

  async execute(input: TransactionInput): Promise<Transaction> {
    // TODO(ne0dev:engineer): validações de negócio
    return this.repository.create(input);
  }
}
