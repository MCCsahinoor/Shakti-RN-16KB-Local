import { I_GiftDeliveryAddressFormDataRequest, I_GiftDeliveryAddressInsert, IGiftDeliveryAddressRepository } from "../../repositories/IGiftDeliveryAddressRepository";

export class GiftDeliveryAddressUseCase {
    private readonly GiftDeliveryAddressRepository: IGiftDeliveryAddressRepository;

    constructor(GiftDeliveryAddressRepository: IGiftDeliveryAddressRepository) {
        this.GiftDeliveryAddressRepository = GiftDeliveryAddressRepository;
    }

    async execute(credentials: I_GiftDeliveryAddressFormDataRequest): Promise<I_GiftDeliveryAddressInsert> {
        return this.GiftDeliveryAddressRepository.GiftDeliveryAddressInsert(credentials);
    }
}