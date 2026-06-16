import { CreateProfileUseCase } from "../../application/usecases/CreateProfileUseCase";
import { ProfileInput } from "../../application/dtos/ProfileInput";

export class ProfileController {
  constructor(private readonly createProfile: CreateProfileUseCase) {}

  async handle(req: { body: ProfileInput }) {
    return this.createProfile.execute(req.body);
  }
}
