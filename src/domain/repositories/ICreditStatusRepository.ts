export interface I_Scheme_List_Request {
    Dlr_Code: string;

}

export interface I_Insert_Update_Details_Request {
    jsonstr: string;
}


export interface I_Insert_Update_Details_Response {
    NoOfRecord: number,
    Msg: string,
    ValidUserYN: string,
    data: any
}

export interface ICreditStatusRepository {
    getSchemeList(data: I_Scheme_List_Request): Promise<any>;
    InsertUpdateDetails(data: I_Insert_Update_Details_Request): Promise<I_Insert_Update_Details_Response>;
}