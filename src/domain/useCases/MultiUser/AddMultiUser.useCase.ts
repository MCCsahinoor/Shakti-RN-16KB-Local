import { I_Add_Multi_User_Request, I_Add_Multi_User_Res, IMultiUsersRepository } from "../../repositories/IMultiUsers";

export class AddMultiUserUseCase {
    constructor(private readonly multiUserRepository: IMultiUsersRepository) { }

    async execute(credentials: I_Add_Multi_User_Request): Promise<I_Add_Multi_User_Res> {
        return await this.multiUserRepository.AddMultiUser(credentials);
    }
} 