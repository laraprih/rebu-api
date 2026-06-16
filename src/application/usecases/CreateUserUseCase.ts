import { User } from "../../domain/entities/User";
import { UserRepository } from "../../domain/repositories/UserRepository";
import { UserInput } from "../dtos/UserInput";

export class CreateUserUseCase {
  constructor(private readonly repository: UserRepository) {}

  async execute(input: UserInput): Promise<User> {
    // TODO(ne0dev:engineer): review:intent-unknown, validation
    return this.repository.create(input);
  }
}
