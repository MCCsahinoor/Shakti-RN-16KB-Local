import { I_Shade_List_Request, IUtilityColorCatalogueRepositories } from "../../repositories/utility/IUtilityColorCatalogueRepositories";


export class GetShadeListUseCase {
    constructor(private readonly shadeList: IUtilityColorCatalogueRepositories) { }

    async execute(data: I_Shade_List_Request): Promise<any> {
        return await this.shadeList.getShadeList(data);
    }
} 