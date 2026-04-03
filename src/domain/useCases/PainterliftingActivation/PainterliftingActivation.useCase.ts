import { I_getAccessoriesReqList, I_getAccessoriesReqList_Request, IPainterliftingActivationRepository } from "../../repositories/IPainterliftingActivationRepository";

export class PainterliftingActivationUseCase {
    constructor(private readonly painterliftingActivationRepository: IPainterliftingActivationRepository) { }

    async execute(data: I_getAccessoriesReqList_Request): Promise<I_getAccessoriesReqList> {
        return await this.painterliftingActivationRepository.getAccessoriesReqList(data);
    }
}