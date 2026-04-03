import { I_Get_Urban_Lead_Order_Dtls_Request, IMiscellaneousRepository } from "../../../repositories/IMiscellaneousRepository";

export class GetUrbanLeadOrderDtlsUseCase {
    constructor(private readonly UrbanLeadOrderDtlsdata: IMiscellaneousRepository) { }
    async execute(urbanLeadOrderDtlsdatadata: I_Get_Urban_Lead_Order_Dtls_Request): Promise<any> {
        return await this.UrbanLeadOrderDtlsdata.GetUrbanLeadOrderDtls(urbanLeadOrderDtlsdatadata);
    }
}