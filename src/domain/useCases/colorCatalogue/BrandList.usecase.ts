import { I_Brand_List_Request, IUtilityColorCatalogueRepositories } from "../../repositories/utility/IUtilityColorCatalogueRepositories";


export class GetBrandListUseCase {
    constructor(private readonly categoryList: IUtilityColorCatalogueRepositories) { }

    async execute(data: I_Brand_List_Request): Promise<any> {
        return await this.categoryList.getBrandList(data);
    }
} 