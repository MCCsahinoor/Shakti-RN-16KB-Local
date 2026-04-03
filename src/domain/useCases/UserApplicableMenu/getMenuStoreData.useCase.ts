import { IUserApplicableMenuRepository } from "../../repositories/IUserApplicableMenuRepository";



export class GetMenuStoreDataUseCase {
    constructor(private readonly menuRepository: IUserApplicableMenuRepository) { }

    execute(): any | null {
        return this.menuRepository.getStoredUserApplicableMenu();
    }
}