import { I_slcProductList, I_slcProductList_Request, IPainterliftingActivationRepository } from "../../repositories/IPainterliftingActivationRepository";

export class SlcProductListUseCase {
    constructor(private readonly painterliftingActivationRepository: IPainterliftingActivationRepository) { }

    async execute(data: I_slcProductList_Request): Promise<I_slcProductList> {
        return await this.painterliftingActivationRepository.slcProductList(data);
    }
}