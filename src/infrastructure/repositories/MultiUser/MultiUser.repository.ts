import { MultiUserListEntities } from "../../../domain/entities/MultiUser/MultiUserList.entities";
import { I_Add_Multi_User_List_Res, I_Add_Multi_User_Request, I_Add_Multi_User_Res, I_Get_Multi_User_Request, IMultiUsersRepository } from "../../../domain/repositories/IMultiUsers";
import { ALL_ENDPOINTS } from "../../adopter/Endpoints/endpoint";
import { PrivateHTTP } from "../../adopter/http/PrivateHttp";
import { getHeaders } from "../../services/network/network";
import { I_Add_Multi_User_Response, I_Get_Multi_User_Response } from "./MultiUser.interface";

export class MultiUserRepository implements IMultiUsersRepository {
    private readonly privateHttp: PrivateHTTP;

    constructor() {
        this.privateHttp = new PrivateHTTP();
    }

    async AddMultiUser(params: I_Add_Multi_User_Request): Promise<I_Add_Multi_User_Res> {
        const res = await this.privateHttp.get<I_Add_Multi_User_Response>(ALL_ENDPOINTS.InsertUpdateMultiuser, { params, ...getHeaders() });
        return {
            Msg: res?.data?.Msg?.en || '',
            ValidUserYN: res?.data?.UserValid?.ValidUserYN || '',
            NoOfRecord: res?.data?.NoOfRecord || 0,
        };
    }

    async GetMultiuserList(params: I_Get_Multi_User_Request): Promise<I_Add_Multi_User_List_Res> {
        const res = await this.privateHttp.get<I_Get_Multi_User_Response>(ALL_ENDPOINTS.GetMultiuserList, { params, ...getHeaders() });
        const mainData = res.data;
        return {
            Msg: mainData?.Msg?.en || '',
            ValidUserYN: mainData?.UserValid?.ValidUserYN || '',
            NoOfRecord: mainData?.NoOfRecord || 0,
            Data: mainData && mainData.Ds && mainData.Ds.find((item: any) => item.Key === 'Tabel1')?.Value?.map((item: any) => new MultiUserListEntities(item)) || [],
        };
    }

}