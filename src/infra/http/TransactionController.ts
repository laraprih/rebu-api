import { CreateTransactionUseCase } from "../../application/usecases/CreateTransactionUseCase";
import { TransactionInput } from "../../application/dtos/TransactionInput";

export class TransactionController {
  constructor(private readonly createTransaction: CreateTransactionUseCase) {}

  async handle(req: { body: TransactionInput }) {
    return this.createTransaction.execute(req.body);
  }
}
