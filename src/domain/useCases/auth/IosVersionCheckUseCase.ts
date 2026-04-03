import { I_AppVersionUpdate, IAuthRepository, I_AppVersionUpdateResponse, I_App_Version_Get_New_Request, I_App_Version_Get_New_Response } from "../../repositories/IAuthRepository";

export class IosVersionCheckUseCase {
    constructor(private readonly authRepository: IAuthRepository) { }

    async execute(credentials: I_App_Version_Get_New_Request): Promise<I_App_Version_Get_New_Response> {
        return await this.authRepository.AppVersionGetNew(credentials);
    }
} 