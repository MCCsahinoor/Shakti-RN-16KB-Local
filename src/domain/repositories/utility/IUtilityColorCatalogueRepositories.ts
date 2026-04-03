export interface I_Category_List_Request {
    depot_codes: [string | number],
    keyword: string,
}

export interface I_Brand_List_Request {
    keyword: string,
    sort_by: string,
    category: string,
    depot_codes: [string | number],
    search_filters: string[]
}
export interface I_Shade_List_Request {
    brand_id: string,
    search_keyword: string,
    shade_card_id: number
}
export interface IUtilityColorCatalogueRepositories {
    getCategoryList(data: I_Category_List_Request): Promise<any>
    getBrandList(data: I_Brand_List_Request): Promise<any>
    getShadeList(data: I_Shade_List_Request): Promise<any>
}


