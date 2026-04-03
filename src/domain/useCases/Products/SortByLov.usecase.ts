import { I_Sort_By_Lov_res, IUtilityProductsRepositories } from "../../repositories/utility/IUtilityProductsRepositories";

export class GetSortByLovUseCase {
    constructor(private readonly sortByLov: IUtilityProductsRepositories) { }
    async execute(): Promise<I_Sort_By_Lov_res> {
        return await this.sortByLov.getSortByLov();
    }
} 