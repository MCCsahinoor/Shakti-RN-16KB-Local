import { I_Get_Dashboard_Pntr_Wise_Lead_Dtls_Request, IPaintersRepository } from "../../repositories/IPaintersRepository";

export class GetDashboardPntrWiseLeadDtlsUseCase {
    constructor(private readonly DashboardPntrWiseLeadDtls: IPaintersRepository) { }
    async execute(data: I_Get_Dashboard_Pntr_Wise_Lead_Dtls_Request): Promise<any> {
        return await this.DashboardPntrWiseLeadDtls.GetDashboardPntrWiseLeadDtls(data);
    }
}