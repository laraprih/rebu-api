import { Profile } from "../entities/Profile";
import { ProfileInput } from "../../application/dtos/ProfileInput";

// Porta (IoC): a aplicação depende desta interface, nunca da infra.
export interface ProfileRepository {
  create(data: ProfileInput): Promise<Profile>;
  findById(id: string): Promise<Profile | null>;
}
