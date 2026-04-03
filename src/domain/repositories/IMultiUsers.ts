import { MultiUserListEntities } from "../entities/MultiUser/MultiUserList.entities";

export interface I_Add_Multi_User_Request {
    Dlr_Code: string;
    Req_Name: string;
    Mobile_No: string;
    Req_Email: string;
    Req_Full_Limited_Access: string;
}

export interface I_Add_Multi_User_Res {
    Msg: string;
    ValidUserYN: string;
    NoOfRecord: number;
}

export interface I_Get_Multi_User_Request {
    Dlr_Code: string;
}

export interface I_Add_Multi_User_List_Res {
    Msg: string;
    ValidUserYN: string;
    NoOfRecord: number;
    Data: MultiUserListEntities[];
}

export interface IMultiUsersRepository {
    AddMultiUser(credentials: I_Add_Multi_User_Request): Promise<I_Add_Multi_User_Res>;
    GetMultiuserList(params: I_Get_Multi_User_Request): Promise<I_Add_Multi_User_List_Res>;
}