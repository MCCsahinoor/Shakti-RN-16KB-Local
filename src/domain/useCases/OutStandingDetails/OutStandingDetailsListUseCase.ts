import { IGetDashboardSalesOSTrxParams, IOutStandingListDataAll, IOutStandingTypeRepository } from "../../repositories/IOutStandingDetailsRepository";

export class OutStandingDetailsListUseCase {
    constructor(private readonly OutStandingDetailsRepository: IOutStandingTypeRepository,) { }

    async execute(credentials: IGetDashboardSalesOSTrxParams): Promise<IOutStandingListDataAll> {
        return await this.OutStandingDetailsRepository.getDashboardSalesOSTrx(credentials);
    }
} 