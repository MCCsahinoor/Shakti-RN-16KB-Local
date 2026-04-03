import { RetailerTypeListResult } from "../../entities/OutStandingDetails/ReatailerTypeList";
import { IGetRetailerListParams, IOutStandingTypeRepository } from "../../repositories/IOutStandingDetailsRepository";

export class RetailerTypeListUseCase {
    constructor(
        private readonly retailerTypeListRepository: IOutStandingTypeRepository,
    ) { }

    async execute(
        params: IGetRetailerListParams,
    ): Promise<RetailerTypeListResult> {
        return this.retailerTypeListRepository.getRetailerList(params);
    }
}
