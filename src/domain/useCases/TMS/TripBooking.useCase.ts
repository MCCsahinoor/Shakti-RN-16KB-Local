import { IInsertDealerTripDetailsRes, IInsertDealerTripDetailsResponse, ITaxiBookingDealerAvailableTripResponse, ITMSRepository } from "../../repositories/ITMSRepository";

export class TripBookingUseCase {
    constructor(private readonly TMSRepository: ITMSRepository) { 
        this.TMSRepository = TMSRepository
    }

    async execute(credentials: IInsertDealerTripDetailsResponse): Promise<IInsertDealerTripDetailsRes> {
        return await this.TMSRepository.InsertDealerTripDetails(credentials);
    }
}