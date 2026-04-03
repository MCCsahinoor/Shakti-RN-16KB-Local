import { I_Category_List_Request, IUtilityColorCatalogueRepositories } from "../../repositories/utility/IUtilityColorCatalogueRepositories";


export class GetCategoryListUseCase {
  constructor(private readonly categoryList: IUtilityColorCatalogueRepositories) { }
  async execute(data: I_Category_List_Request): Promise<any> {
    return await this.categoryList.getCategoryList(data);
  }
} 