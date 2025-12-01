import { isSupervisorCodeValid } from "../../config/supervisorCodes";

export class VerifySupervisorCodeUseCase {
  async run(code: string): Promise<boolean> {
    return isSupervisorCodeValid(code);
  }
}
