import { I_User_Details_Store, IAuthRepository } from "../../../repositories/IAuthRepository";



export class SetUserDetailsUseCase {
    constructor(private readonly authRepository: IAuthRepository) { }

    execute(userDetails: I_User_Details_Store) {
        return this.authRepository.storeUserDetails(userDetails);
    }
} 