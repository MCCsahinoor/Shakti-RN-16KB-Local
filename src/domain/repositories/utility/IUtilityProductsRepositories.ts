import { ShadeData } from "../../entities/ColorCatalogue/ShadeListData"
import { CategoryDetails } from "../../entities/Products/CategoryDetails"
import { SortByLovData } from "../../entities/Products/SortByLovData"

export interface I_Brand_Details_Request {
    brands: [string],
    site_id: string,
    depot_codes: [string | number]

}
export interface I_Category_Details_Request {
    category_id: string,
    depot_codes: [string | number]
}
export interface I_Brand_Details_res {
    shadeCardList: ShadeData[]
}

export interface I_Category_Details_res {
    categoryDetails: CategoryDetails[]
}
export interface I_Sort_By_Lov_res {
    data: never[]
    sortByLovList: never[]
    sortByLovData: SortByLovData[]
}
export interface IUtilityProductsRepositories {
    getBrandDetails(data: I_Brand_Details_Request): Promise<I_Brand_Details_res>
    getCategoryDetails(data: I_Category_Details_Request): Promise<I_Category_Details_res>
    getSortByLov(): Promise<I_Sort_By_Lov_res>
}

