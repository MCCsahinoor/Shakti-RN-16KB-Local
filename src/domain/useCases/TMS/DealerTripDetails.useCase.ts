import { IGetDealerTripDetails, IGetDealerTripDetailsResponse, ITMSRepository } from "../../repositories/ITMSRepository";

export class DealerTripDetailsUseCase {
    constructor(private readonly TMSRepository: ITMSRepository) { 
        this.TMSRepository = TMSRepository
    }

    async execute(data: IGetDealerTripDetails): Promise<IGetDealerTripDetailsResponse> {
        return await this.TMSRepository.GetDealerTripDetails(data);
    }
}