import { IDeleteDealerTripDetails, ITMSRepository } from "../../repositories/ITMSRepository";

export class TripDeleteUseCase {
    constructor(private readonly TMSRepository: ITMSRepository) { 
        this.TMSRepository = TMSRepository
    }

    async execute(credentials: IDeleteDealerTripDetails): Promise<any> {
        return await this.TMSRepository.DeleteDealerTripDetails(credentials);
    }
}