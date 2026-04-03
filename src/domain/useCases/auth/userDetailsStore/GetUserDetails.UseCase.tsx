import { I_User_Details_Store, IAuthRepository } from "../../../repositories/IAuthRepository";

export class GetUserDetailsUseCase {
    constructor(private readonly authRepository: IAuthRepository) { }

    execute(): I_User_Details_Store | null {
        return this.authRepository.getUserDetails();
    }
}