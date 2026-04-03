import { I_GiftDeliveryAddressGetData, I_GiftDeliveryAddressGetRequest, I_GiftDeliveryAddressInsert, IGiftDeliveryAddressRepository } from "../../repositories/IGiftDeliveryAddressRepository";

export class GiftDeliveryAddressGetUseCase {
    private readonly GiftDeliveryAddressRepository: IGiftDeliveryAddressRepository;

    constructor(GiftDeliveryAddressRepository: IGiftDeliveryAddressRepository) {
        this.GiftDeliveryAddressRepository = GiftDeliveryAddressRepository;
    }

    async execute(credentials: I_GiftDeliveryAddressGetRequest): Promise<I_GiftDeliveryAddressGetData> {
        return this.GiftDeliveryAddressRepository.GiftDeliveryAddressGet(credentials);
    }
}