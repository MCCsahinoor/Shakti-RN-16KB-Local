import { ConsumerSamplingEntity } from "../../entities/ConsumerSampling/ConsumerSampling.entities";
import { IConsumerSamplingListCredentials, IConsumerSamplingRepository } from "../../repositories/IConsumerSamplingRepository";

export class ConsumerSamplingListUseCase {
    constructor(private readonly consumerSamplingRepository: IConsumerSamplingRepository) { }

    async execute(credentials: IConsumerSamplingListCredentials): Promise<ConsumerSamplingEntity[]> {
        return await this.consumerSamplingRepository.GetConsumerSamplingList(credentials);
    }
} 