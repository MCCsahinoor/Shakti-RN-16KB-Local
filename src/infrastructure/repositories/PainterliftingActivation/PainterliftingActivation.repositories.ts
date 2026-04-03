import { AccessoriesReqListEntity, IgetAccessoriesReqListValue } from "../../../domain/entities/PainterliftingActivation/PainterliftingActivation.entities";
import { sclProductListEntity } from "../../../domain/entities/PainterliftingActivation/slcProductList.entities";
import { I_getAccessoriesReqList, I_getAccessoriesReqList_Request, I_slcProductList, I_slcProductList_Request, I_SubmitSlcApprovalData_Request, IPainterliftingActivationRepository } from "../../../domain/repositories/IPainterliftingActivationRepository";
import { ALL_ENDPOINTS } from "../../adopter/Endpoints/endpoint";
import { PrivateHTTP } from "../../adopter/http/PrivateHttp";
import { I_getAccessoriesReqList_Response, I_slcProductList_Response, I_slcProductList_ValueResponse } from "./PainterliftingActivation.interface";

export class PainterliftingActivationRepository implements IPainterliftingActivationRepository {
    private readonly privateHttp: PrivateHTTP;

    constructor() {
        this.privateHttp = new PrivateHTTP({ allowHeaders: true });
    }

    async getAccessoriesReqList(data: I_getAccessoriesReqList_Request): Promise<I_getAccessoriesReqList> {
        const res = await this.privateHttp.post<I_getAccessoriesReqList_Response[]>(ALL_ENDPOINTS.GetSlcPainterList, data);
        const mainData = res.data;
        const table0 = Array.isArray(mainData) ? mainData.find((item: I_getAccessoriesReqList_Response) => item.Key === 'Table0') : null;
        return {
            data: table0?.Value?.map((item: IgetAccessoriesReqListValue) => new AccessoriesReqListEntity(item)) ?? [],
        }
    }

    async slcProductList(data: I_slcProductList_Request): Promise<I_slcProductList> {
        const res = await this.privateHttp.post<I_slcProductList_Response>(ALL_ENDPOINTS.GetSlcProductList, data);
        const mainData = res.data;
        const table0 = Array.isArray(mainData) ? mainData.find((item: I_getAccessoriesReqList_Response) => item.Key === 'Table0') : null;
        return {
            data: table0?.Value?.map((item: I_slcProductList_ValueResponse) => new sclProductListEntity(item)) ?? [],
        }
    }

    async SubmitSlcApprovalData(data: I_SubmitSlcApprovalData_Request): Promise<any> {
        const res = await this.privateHttp.post<any>(ALL_ENDPOINTS.SubmitSlcApprovalData, data);
        return res.data;
    }
}
