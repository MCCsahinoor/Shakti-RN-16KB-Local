import { OutStandingTypeListResult } from "../../entities/OutStandingDetails/OutStandingTypeList";
import { IOutStandingTypeRepository } from "../../repositories/IOutStandingDetailsRepository";

export class OutStandingTypeListUseCase {
    constructor(
        private readonly OutStandingDetailsRepository: IOutStandingTypeRepository,
    ) { }

    async execute(): Promise<OutStandingTypeListResult> {
        return await this.OutStandingDetailsRepository.getOutStandingTypeList();
    }
}
