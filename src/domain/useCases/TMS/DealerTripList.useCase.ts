import { IGetDealerTripListResponse, IGetTRipList, ITMSRepository } from "../../repositories/ITMSRepository";

export class DealerTripListUseCase {
    constructor(private readonly TMSRepository: ITMSRepository) { 
        this.TMSRepository = TMSRepository
    }

    async execute(credentials: IGetTRipList): Promise<IGetDealerTripListResponse> {
        return await this.TMSRepository.GetDealerTripList(credentials);
    }
}