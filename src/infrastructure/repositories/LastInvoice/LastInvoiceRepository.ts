import { PrivateHTTP } from '../../adopter/http/PrivateHttp';
import { ALL_ENDPOINTS } from '../../adopter/Endpoints/endpoint';
import { CREATE_FORMDATA } from '../../services/network/network';
import { I_Get_Credit_Notes_Details_Request, I_Get_Credit_Notes_Details_res, I_Get_Dashboard_Sales_Trx_List_Request, I_Get_Debit_Notes_Details_Request, I_Get_Debit_Notes_Details_res, ILastInvoiceRepository } from '../../../domain/repositories/ILastInvoiceRepository';
import { DashboardSalesTrxListResponse } from '../../../domain/entities/DashboardDetails/DashboardSalesTrxListResponse';
import { CreditNotesDetails } from '../../../domain/entities/DashboardDetails/CreditNotesDetails';
import { DebitNotesDetails } from '../../../domain/entities/DashboardDetails/DebitNotesDetails';

interface IDashboardSalesTrxListResponse {
    UserValid: {
        ValidUserYN: string;
    };
    NoOfRecord: number;
    UsedToken: number;
    Ds: Array<{
        Key: string;
        Value: any[];
    }>;
}
interface ICreditNotesDetailsResponse {
    DocNo: string,
    SchemeId: string,
    Description: string
}

export class LastInvoiceRepository implements ILastInvoiceRepository {
    private readonly privateHttp: PrivateHTTP;

    constructor() {
        this.privateHttp = new PrivateHTTP({ allowHeaders: true });
    }

    async GetDashboardSalesTrxList(
        credentials: I_Get_Dashboard_Sales_Trx_List_Request,
    ): Promise<DashboardSalesTrxListResponse> {
        const formData = credentials ? CREATE_FORMDATA(credentials) : null;
        const res = await this.privateHttp.post<IDashboardSalesTrxListResponse>(
            ALL_ENDPOINTS.GetDashboardSalesTrxList,
            formData,
            { headers: { 'Content-Type': 'multipart/form-data' } },
        );

        // If no response or invalid user, return empty response
        if (
            !res?.data ||
            !res.data.UserValid ||
            res.data.UserValid.ValidUserYN !== 'Y'
        ) {
            return new DashboardSalesTrxListResponse([]);
        }

        // If no Ds array or empty, return empty response
        if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
            return new DashboardSalesTrxListResponse([]);
        }

        return new DashboardSalesTrxListResponse(res.data.Ds);
    }

    async GetCreditNotesDetails(data: I_Get_Credit_Notes_Details_Request): Promise<I_Get_Credit_Notes_Details_res> {
        const { dealerCode, TrxNo } = data;

        const res = await this.privateHttp.post<any>(
            ALL_ENDPOINTS.GetCreditNotesDetails,
            null,
            {
                params: {
                    dealerCode,
                    TrxNo,
                }
            }
        );

        console.log('API raw response >>>', res.data);
        if (res.data && res.data.DocNo) {
            return {
                creditNotesDetails: [new CreditNotesDetails(res.data)],
            };
        }

        if (res.data && res.data.data && res.data.data.DocNo) {
            return {
                creditNotesDetails: [new CreditNotesDetails(res.data.data)],
            };
        }

        return {
            creditNotesDetails: [],
        };
    }
    async GetDebitNotesDetails(data: I_Get_Debit_Notes_Details_Request): Promise<I_Get_Debit_Notes_Details_res> {
        const { dealerCode, TrxNo } = data;

        const res = await this.privateHttp.post<any>(
            ALL_ENDPOINTS.GetDebitNotesDetails,
            null,
            {
                params: {
                    dealerCode,
                    TrxNo,
                }
            }
        );

        console.log('API raw response >>>', res.data);
        if (res.data && res.data.DocNo) {
            return {
                debitNotesDetails: [new DebitNotesDetails(res.data)],
            };
        }

        if (res.data && res.data.data && res.data.data.DocNo) {
            return {
                debitNotesDetails: [new DebitNotesDetails(res.data.data)],
            };
        }

        return {
            debitNotesDetails: [],
        };
    }



}
