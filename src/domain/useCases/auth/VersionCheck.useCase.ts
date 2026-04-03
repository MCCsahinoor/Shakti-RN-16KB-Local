import { I_AppVersionUpdate, IAuthRepository, I_AppVersionUpdateResponse } from "../../repositories/IAuthRepository";

export class VersionCheckUseCase {
    constructor(private readonly authRepository: IAuthRepository) {}
  
    async execute(credentials: I_AppVersionUpdate): Promise<I_AppVersionUpdateResponse> {
      return await this.authRepository.getAppVersionUpdate(credentials);
    }
  } 