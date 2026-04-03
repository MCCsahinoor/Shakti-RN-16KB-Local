import { I_Brand_Details_Request, I_Brand_Details_res, IUtilityProductsRepositories } from "../../repositories/utility/IUtilityProductsRepositories";

export class GetBrandDetailsUseCase {
    constructor(private readonly brandDetails: IUtilityProductsRepositories) { }
    async execute(data: I_Brand_Details_Request): Promise<I_Brand_Details_res> {
        return await this.brandDetails.getBrandDetails(data);
    }
} 