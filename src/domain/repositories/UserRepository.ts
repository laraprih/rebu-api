import { User } from "../entities/User";
import { UserInput } from "../../application/dtos/UserInput";

// Porta (IoC): a aplicação depende desta interface, nunca da infra.
export interface UserRepository {
  create(data: UserInput): Promise<User>;
  findById(id: string): Promise<User | null>;
}
