import { IGetTRipList, ITaxiBookingDealerAvailableTripResponse, ITMSRepository } from "../../repositories/ITMSRepository";

export class AvailableTripUseCase {
    constructor(private readonly TMSRepository: ITMSRepository) { 
        this.TMSRepository = TMSRepository
    }

    async execute(credentials: IGetTRipList): Promise<ITaxiBookingDealerAvailableTripResponse> {
        return await this.TMSRepository.GetTaxiBookingDealerAvailableTrip(credentials);
    }
}