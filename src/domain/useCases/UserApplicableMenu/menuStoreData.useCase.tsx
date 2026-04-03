import { IUserApplicableMenuRepository } from "../../repositories/IUserApplicableMenuRepository";

export class MenuStoreDataUseCase {
    constructor(private readonly menuRepository: IUserApplicableMenuRepository) { }

    execute(data: any) {
        return this.menuRepository.storeUserApplicableMenu(data);
    }
} 