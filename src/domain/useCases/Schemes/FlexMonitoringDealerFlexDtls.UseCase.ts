import { I_FlexMonitoringDealerFlexDtls_Request, ISchemeListRepository } from "../../repositories/ISchemesRepository";

export class FlexMonitoringDealerFlexDtlsUseCase {
    constructor(private readonly FlexMonitoringDealerFlexDtlsData: ISchemeListRepository) { }
    async execute(flexMonitoringDealerFlexDtlsData: I_FlexMonitoringDealerFlexDtls_Request): Promise<any> {
        return await this.FlexMonitoringDealerFlexDtlsData.GetFlexMonitoringDealerFlexDtls(flexMonitoringDealerFlexDtlsData);
    }
}
