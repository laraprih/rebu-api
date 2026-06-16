import { Profile } from "../../domain/entities/Profile";
import { ProfileRepository } from "../../domain/repositories/ProfileRepository";
import { ProfileInput } from "../dtos/ProfileInput";

export class CreateProfileUseCase {
  constructor(private readonly repository: ProfileRepository) {}

  async execute(input: ProfileInput): Promise<Profile> {
    // TODO(ne0dev:engineer): validações de negócio
    return this.repository.create(input);
  }
}
