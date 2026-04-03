
import { IConsumerSamplingDetailsCredentials, IConsumerSamplingDetailsFormatted, IConsumerSamplingRepository } from "../../repositories/IConsumerSamplingRepository";

export class ConsumerSamplingDetailsUseCase {
    constructor(private readonly consumerSamplingRepository: IConsumerSamplingRepository) { }

    async execute(credentials: IConsumerSamplingDetailsCredentials): Promise<IConsumerSamplingDetailsFormatted> {
        return await this.consumerSamplingRepository.ConsumerSamplingDetails(credentials);
    }
} 