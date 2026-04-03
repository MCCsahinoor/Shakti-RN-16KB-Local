import { changePasswordRepository } from "../../../infrastructure/repositories/ChangePassword/ChangePasswordRepository";
import { I_ChangePassword_Request } from "../../repositories/IChangePasswordRepository";

export class GetChangePasswordUseCase {
    constructor(private readonly ChangePasswordData: changePasswordRepository) { }
    async execute(passworddata: I_ChangePassword_Request): Promise<any> {
        return await this.ChangePasswordData.getChangePassword(passworddata);
    }
}