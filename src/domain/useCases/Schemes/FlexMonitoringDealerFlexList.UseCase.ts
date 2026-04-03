import { I_FlexMonitoringDealerFlexList_Request, ISchemeListRepository } from "../../repositories/ISchemesRepository";

export class FlexMonitoringDealerFlexListUseCase {
    constructor(private readonly FlexMonitoringDealerFlexListData: ISchemeListRepository) { }
    async execute(flexMonitoringDealerFlexListData: I_FlexMonitoringDealerFlexList_Request): Promise<any> {
        return await this.FlexMonitoringDealerFlexListData.GetFlexMonitoringDealerFlexList(flexMonitoringDealerFlexListData);
    }
}
