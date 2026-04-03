import { ValueTokenDenominationEntities } from "../../../domain/entities/ValueToken/ValueTokenDenomination/ValueTokenDenomination.entities";
import { IAllProductDetailsResponse, IProductDetailsReq, IValueTokenDenominationRepository, IValueTokenDenominationResponse } from "../../../domain/repositories/ValueToken/IValueTokenDenominationRepository";
import { IProductDetailsResponse, IValueTokenDenomination } from "./interface/ValueTokenDenomination.interface";
import { ALL_ENDPOINTS } from "../../adopter/Endpoints/endpoint";
import { PrivateHTTP } from "../../adopter/http/PrivateHttp";
import { ValueTokenProductsDenominationEntities } from "../../../domain/entities/ValueToken/ValueTokenDenomination/ValueTokenProducts.entities";


export class ValueTokenDenominationRepository implements IValueTokenDenominationRepository {
    private readonly privateHttp: PrivateHTTP;

    constructor() {
        this.privateHttp = new PrivateHTTP();
    }

    async ValueTokenGetApplRegn(): Promise<IValueTokenDenominationResponse> {
        const res = await this.privateHttp.get<IValueTokenDenomination>(ALL_ENDPOINTS.ValueTokenGetApplRegn);
        const mainData = res.data;
        return {
            NoOfRecord: mainData?.NoOfRecord ?? 0,
            Msg: mainData?.Msg?.en ?? '',
            ValidUserYN: mainData?.UserValid.ValidUserYN ?? '',
            data: (mainData?.Ds && mainData?.Ds.length > 0 && Array.isArray(mainData?.Ds)) ? mainData?.Ds.map(item => new ValueTokenDenominationEntities(item)) : []
        }
    }

    async ValueTokenGetProdDtls(reqData: IProductDetailsReq): Promise<IAllProductDetailsResponse> {
        const res = await this.privateHttp.get<IProductDetailsResponse>(ALL_ENDPOINTS.ValueTokenGetProdDtls, { params: reqData });
        const mainData = res.data;
        return {
            NoOfRecord: mainData?.NoOfRecord ?? 0,
            Msg: mainData?.Msg?.en ?? '',
            ValidUserYN: mainData?.UserValid.ValidUserYN ?? '',
            data: mainData?.Ds && mainData?.Ds.length > 0 && Array.isArray(mainData?.Ds) ? mainData?.Ds.map(item => new ValueTokenProductsDenominationEntities(item)) : []
        };
    }

}