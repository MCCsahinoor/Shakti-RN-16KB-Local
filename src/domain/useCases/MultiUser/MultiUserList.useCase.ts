import { I_Add_Multi_User_List_Res, I_Get_Multi_User_Request, IMultiUsersRepository } from "../../repositories/IMultiUsers";

export class MultiUserListUseCase {
    constructor(private readonly multiUserRepository: IMultiUsersRepository) { }

    async execute(credentials: I_Get_Multi_User_Request): Promise<I_Add_Multi_User_List_Res> {
        return await this.multiUserRepository.GetMultiuserList(credentials);
    }
} 