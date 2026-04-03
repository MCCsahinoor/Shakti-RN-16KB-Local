import { ValueTokenDenominationEntities } from "../../entities/ValueToken/ValueTokenDenomination/ValueTokenDenomination.entities";
import { ValueTokenProductsDenominationEntities } from "../../entities/ValueToken/ValueTokenDenomination/ValueTokenProducts.entities";

export interface IValueTokenDenominationResponse {
    NoOfRecord: number;
    Msg: string;
    ValidUserYN: string;
    data: ValueTokenDenominationEntities[];
}

export interface IProductDetailsReq {
    regn: string;
}

export interface IAllProductDetailsResponse {
    NoOfRecord: number;
    Msg: string;
    ValidUserYN: string;
    data: ValueTokenProductsDenominationEntities[];
}

export interface IValueTokenDenominationRepository {
    ValueTokenGetApplRegn(): Promise<IValueTokenDenominationResponse>;
    ValueTokenGetProdDtls(reqData: IProductDetailsReq): Promise<IAllProductDetailsResponse>;
}