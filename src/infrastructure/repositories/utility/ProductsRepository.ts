import { BrandDetails } from "../../../domain/entities/Products/BrandDetails";
import { CategoryDetails } from "../../../domain/entities/Products/CategoryDetails";
import { SortByLovData } from "../../../domain/entities/Products/SortByLovData";
import { I_Brand_Details_Request, I_Brand_Details_res, I_Category_Details_Request, I_Category_Details_res, I_Sort_By_Lov_res, IUtilityProductsRepositories } from "../../../domain/repositories/utility/IUtilityProductsRepositories";
import { ALL_ENDPOINTS } from "../../adopter/Endpoints/endpoint";
import { EsamandhPrivateHttp } from "../../adopter/http/EsamandhPrivateHttp";
export class ProductRepository implements IUtilityProductsRepositories {
    private readonly privateHttp: EsamandhPrivateHttp;
    constructor() {
        this.privateHttp = new EsamandhPrivateHttp();
    }

    async getBrandDetails(data: I_Brand_Details_Request): Promise<I_Brand_Details_res> {
        const mainData = JSON.stringify(data)
        const res = await this.privateHttp.get<any>(ALL_ENDPOINTS.GetBrandDetails, { params: { dto: mainData } });
        //console.log("res....", res.data.data);
        return {
            shadeCardList: res.data && res.data.data ? res.data.data.map((item: any) => {
                return new BrandDetails(item);
            }) : [],
        };
    }
    async getCategoryDetails(data: I_Category_Details_Request): Promise<I_Category_Details_res> {
        const mainData = JSON.stringify(data)
        const res = await this.privateHttp.get<any>(ALL_ENDPOINTS.GetCategoryDetails, { params: { dto: mainData } });
        //console.log("res....", res.data.data);
        return {
            categoryDetails: res.data && res.data.data ? res.data.data.map((item: any) => {
                return new CategoryDetails(item);
            }) : [],
        };
    }
    async getSortByLov(): Promise<any> {
        const res = await this.privateHttp.get<any>(ALL_ENDPOINTS.GetSortByLov);
        return {
            sortByLovData: res.data && res.data.data ? res.data.data.map((item: any) => {
                return new SortByLovData(item);
            }) : [],
        };
    }

}

