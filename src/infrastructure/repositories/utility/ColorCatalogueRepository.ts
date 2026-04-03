import { BrandData } from "../../../domain/entities/ColorCatalogue/BrandListData";
import { CategoryData } from "../../../domain/entities/ColorCatalogue/CategoryListData";
import { ShadeData } from "../../../domain/entities/ColorCatalogue/ShadeListData";
import { I_Brand_List_Request, I_Category_List_Request, I_Shade_List_Request, IUtilityColorCatalogueRepositories, } from "../../../domain/repositories/utility/IUtilityColorCatalogueRepositories";
import { ALL_ENDPOINTS } from "../../adopter/Endpoints/endpoint";
import { EsamandhPrivateHttp } from "../../adopter/http/EsamandhPrivateHttp";
import { EsamandhPrivateUtilityHttp } from "../../adopter/http/EsamandhPrivateUtilityHttp";

export class ColorCatalogueRepository implements IUtilityColorCatalogueRepositories {
    private readonly privateHttp: EsamandhPrivateHttp;
    private readonly privateUtilityHttp: EsamandhPrivateUtilityHttp;
    constructor() {
        this.privateHttp = new EsamandhPrivateHttp();
        this.privateUtilityHttp = new EsamandhPrivateUtilityHttp();
    }

    async getCategoryList(data: I_Category_List_Request): Promise<any> {
        const mainData = JSON.stringify(data)
        const res = await this.privateHttp.get<any>(ALL_ENDPOINTS.GetCategoryList, { params: { dto: mainData } });
        //console.log("res....", res.data.data);
        return {
            catalogueList: res.data && res.data.data ? res.data.data.map((item: any) => {
                return new CategoryData(item);
            }) : [],
        };
    }

    async getBrandList(data: I_Brand_List_Request): Promise<any> {
        const mainData = JSON.stringify(data)
        const res = await this.privateHttp.get<any>(ALL_ENDPOINTS.SearchBrands, { params: { dto: mainData } });
        //console.log("res??????????", res.data.data);
        return {
            catalogueList: res.data && res.data.data ? res.data.data.map((item: any) => {
                return new BrandData(item);
            }) : [],
        };
    }
    async getShadeList(data: I_Shade_List_Request): Promise<any> {
        const mainData = JSON.stringify(data);
        const res = await this.privateUtilityHttp.get<any>(ALL_ENDPOINTS.GetAllShades, {
            params: { dto: mainData }
        });

        const responseData = res.data?.data;
        const cbShades = responseData?.cb_shades ?? [];
        const ncbShades = responseData?.ncb_shades ?? [];
        const selectedShades = cbShades.length > 0 ? cbShades : ncbShades;
        return {
            shadeList: selectedShades.map((item: any) => new ShadeData(item))
        };
    }

}

