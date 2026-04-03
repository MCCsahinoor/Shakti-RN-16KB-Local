import { I_Category_Details_Request, I_Category_Details_res, IUtilityProductsRepositories } from "../../repositories/utility/IUtilityProductsRepositories";

export class GetCategoryDetailsUseCase {
    constructor(private readonly categoryDetails: IUtilityProductsRepositories) { }
    async execute(data: I_Category_Details_Request): Promise<I_Category_Details_res> {
        return await this.categoryDetails.getCategoryDetails(data);
    }
} 