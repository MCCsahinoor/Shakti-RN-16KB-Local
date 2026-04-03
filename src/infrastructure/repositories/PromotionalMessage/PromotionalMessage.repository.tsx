import { I_PromotionalMessageDataResponse, I_reqData, I_reqDataVideoViewLog, I_VideoViewLogInsert, IPromotionalMessage } from "../../../domain/repositories/IPromotionalMessage.repository";
import { ALL_ENDPOINTS } from "../../adopter/Endpoints/endpoint";
import { PrivateHTTP } from "../../adopter/http/PrivateHttp";
import { I_VideoViewLogInsert_Response, IPromotionalMessageDetails } from "./PromotionalMessage.interface";
import { PromotionalMessageData } from "../../../domain/entities/PromotionalMessage/PromotionalMessage.entities";

export class PromotionalMessageRepository implements IPromotionalMessage {
    private readonly privateHttp: PrivateHTTP;

    constructor() {
        this.privateHttp = new PrivateHTTP({ allowHeaders: true });
    }

    async GetMessageList(credentials: I_reqData): Promise<I_PromotionalMessageDataResponse> {
        const res = await this.privateHttp.post<IPromotionalMessageDetails>(ALL_ENDPOINTS.GetMessageList, {}, { params: credentials });
        const mainData = res.data;
        return {
            NoOfRecord: mainData?.NoOfRecord || 0,
            data: (mainData && mainData?.NoOfRecord > 0) ? mainData?.Ds.find(item => item.Key === 'Table0')?.Value?.map((item: any) => new PromotionalMessageData(item)) || [] : [],
            Msg: mainData?.Msg.en || '',
            isValidUser: mainData?.UserValid.ValidUserYN || '',
        }
    }

    async VideoViewLogInsert(credentials: I_reqDataVideoViewLog): Promise<I_VideoViewLogInsert> {
        const res = await this.privateHttp.get<I_VideoViewLogInsert_Response>(ALL_ENDPOINTS.VideoViewLogInsert, { params: credentials });
        const mainData = res.data;
        return {
            NoOfRecord: mainData?.NoOfRecord || 0,
            data: [],
            Msg: mainData?.Msg.en || '',
            isValidUser: mainData?.UserValid.ValidUserYN || '',
        };
    }

}