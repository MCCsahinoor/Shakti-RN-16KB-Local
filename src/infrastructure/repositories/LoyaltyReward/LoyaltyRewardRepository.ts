import { AvailableAmtResponse } from "../../../domain/entities/LoyaltyReward/AvailableAmt.entities";
import { OrderDtlsResponse } from "../../../domain/entities/LoyaltyReward/OrderDtls.entities";
import { ProductDtlsResponse } from "../../../domain/entities/LoyaltyReward/ProductDtlsResponse.entities";
import { IGiftCardProductResponseData, ProductListResponse } from "../../../domain/entities/LoyaltyReward/ProductListResponse.entities";
import { ILoyaltyRewardRepository, IGetProductDetailsParams, ISubmitOrderDetailsParams, ISendCardsMailResponse } from "../../../domain/repositories/ILoyaltyRewardRepository";
import { ALL_ENDPOINTS } from "../../adopter/Endpoints/endpoint";
import { PrivateHTTP } from "../../adopter/http/PrivateHttp";
import { IGetAvailableAmtResponse, IGetOrderDetailsResponse, IGetProductDtlsResponse, IGetProductListResponse, ISubmitOrderDetailsResponse, ISendCardsMailApiResponse } from "./LoyaltyRewardRepository.interface";


export class LoyaltyRewardRepository implements ILoyaltyRewardRepository {
    private readonly privateHttp: PrivateHTTP;

    constructor() {
        this.privateHttp = new PrivateHTTP({ allowHeaders: true });
    }

    async getProductList(): Promise<ProductListResponse> {
        const res = await this.privateHttp.get<IGetProductListResponse>(
            ALL_ENDPOINTS.GetProductList,
            {},
        );

        if (
            !res?.data ||
            !res.data.UserValid ||
            res.data.UserValid.ValidUserYN !== 'Y'
        ) {
            return new ProductListResponse([]);
        }

        if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
            return new ProductListResponse([]);
        }

        return new ProductListResponse(res.data.Ds as IGiftCardProductResponseData[]);
    }

    async getProductDtls(params: IGetProductDetailsParams): Promise<ProductDtlsResponse> {
        const res = await this.privateHttp.get<IGetProductDtlsResponse>(
            ALL_ENDPOINTS.GetProductDtls,
            {
                params: {
                    product_id: params.product_id
                }
            },
        );

        if (
            !res?.data ||
            !res.data.UserValid ||
            res.data.UserValid.ValidUserYN !== 'Y'
        ) {
            return new ProductDtlsResponse([]);
        }

        if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
            return new ProductDtlsResponse([]);
        }

        return new ProductDtlsResponse(res.data.Ds);
    }

    async getAvailableAmt(): Promise<AvailableAmtResponse> {
        const res = await this.privateHttp.get<IGetAvailableAmtResponse>(
            ALL_ENDPOINTS.GetAvailableAmt,
            {},
        );

        if (
            !res?.data ||
            !res.data.UserValid ||
            res.data.UserValid.ValidUserYN !== 'Y'
        ) {
            return new AvailableAmtResponse([]);
        }

        if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
            return new AvailableAmtResponse([]);
        }

        return new AvailableAmtResponse(res.data.Ds);
    }

    async SubmitOrderDetails(params: ISubmitOrderDetailsParams): Promise<any> {
        const res = await this.privateHttp.post<ISubmitOrderDetailsResponse>(
            ALL_ENDPOINTS.SubmitOrderDetails,
            params,
            {
                headers: {
                    'Content-Type': 'application/json',
                },
            },
        );

        return {
            Msg: res?.data?.Msg?.en || (typeof res?.data?.Msg === 'string' ? res?.data?.Msg : '') || '',
            ValidUserYN: res?.data?.UserValid?.ValidUserYN || '',
            NoOfRecord: res?.data?.NoOfRecord || 0,
        };
    }
    async getOrderDetails(): Promise<OrderDtlsResponse> {
        const res = await this.privateHttp.get<IGetOrderDetailsResponse>(
            ALL_ENDPOINTS.GetOrderDetails,
            {},
        );

        if (
            !res?.data ||
            !res.data.UserValid ||
            res.data.UserValid.ValidUserYN !== 'Y'
        ) {
            return new OrderDtlsResponse([]);
        }

        if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
            return new OrderDtlsResponse([]);
        }

        // Map the API response to match IOrderDtlsResponseData structure
        const mappedData = res.data.Ds.map(item => ({
            Key: item.Key,
            Value: item.Value?.map(value => ({
                ...value,
                show_card_yn: value.show_card_yn || '',
            })) || [],
        }));

        return new OrderDtlsResponse(mappedData);
    }
    async SendCardsMail(): Promise<ISendCardsMailResponse> {
        const res = await this.privateHttp.get<ISendCardsMailApiResponse>(
            ALL_ENDPOINTS.SendCardsMail,
            {},
        );

        return {
            Msg: res?.data?.Msg?.en || (typeof res?.data?.Msg === 'string' ? res?.data?.Msg : '') || '',
            ValidUserYN: res?.data?.UserValid?.ValidUserYN || '',
            NoOfRecord: res?.data?.NoOfRecord || 0,
            data: res?.data?.Ds || [],
        };
    }
}
