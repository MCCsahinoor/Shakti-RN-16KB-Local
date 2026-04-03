import { SchemeListData } from "../../../domain/entities/CreditStatus/SchemeListData";
import { I_Insert_Update_Details_Response, I_Scheme_List_Request, ICreditStatusRepository } from "../../../domain/repositories/ICreditStatusRepository";
import { ALL_ENDPOINTS } from "../../adopter/Endpoints/endpoint";
import { PrivateHTTP } from "../../adopter/http/PrivateHttp";
import { I_InsertUpdateDetails } from "./CreditStatusRepository.interface";

export class CreditStatusRepository implements ICreditStatusRepository {

    private readonly privateHttp: PrivateHTTP;
    constructor() {
        this.privateHttp = new PrivateHTTP();
    }

    async getSchemeList(
        params: I_Scheme_List_Request
    ): Promise<{ data: SchemeListData[] }> {
        const res = await this.privateHttp.get<any>(
            ALL_ENDPOINTS.GetSchemeListVr1,
            { params }
        );

        const schemeList = res.data?.Ds?.[0]?.Value || [];
        return {
            data: Array.isArray(schemeList)
                ? schemeList.map(item => new SchemeListData(item))
                : [],
        };
    }

    async InsertUpdateDetails(params: any): Promise<I_Insert_Update_Details_Response> {
        const res = await this.privateHttp.get<I_InsertUpdateDetails>(ALL_ENDPOINTS.InsertUpdateDetails, { params });
        const mainData = res.data;
        return {
            NoOfRecord: mainData?.NoOfRecord ?? 0,
            Msg: mainData?.Msg?.en ?? '',
            ValidUserYN: mainData?.UserValid.ValidUserYN ?? '',
            data: mainData?.Ds ?? null
        }
    }

}