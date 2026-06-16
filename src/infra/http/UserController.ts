import { CreateUserUseCase } from "../../application/usecases/CreateUserUseCase";
import { UserInput } from "../../application/dtos/UserInput";

export class UserController {
  constructor(private readonly createUser: CreateUserUseCase) {}

  async handle(req: { body: UserInput }) {
    return this.createUser.execute(req.body);
  }
}
