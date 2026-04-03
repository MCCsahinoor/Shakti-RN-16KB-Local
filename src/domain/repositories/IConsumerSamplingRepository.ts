import { ConsumerSamplingEntity } from "../entities/ConsumerSampling/ConsumerSampling.entities";
import { ConsumerSamplingProduct } from "../entities/ConsumerSampling/ConsumerSamplingProduct.entities";
import { ConsumerSamplingDetails } from "../entities/ConsumerSampling/ConsumerSamplingDetails.entities";
import { ConsumerSamplingImageData } from "../entities/ConsumerSampling/ConsumerSamplingProduct.entities";

export interface IConsumerSamplingListCredentials {
    dealerCode: string;
    fromDate: string;
    toDate: string;
}


export interface IConsumerSamplingDetailsCredentials {
    dealerCode: string;
    sampId: string;
}


export interface IConsumerSamplingDetailsFormatted {
    details: ConsumerSamplingDetails[];
    product: ConsumerSamplingProduct[];
    images: ConsumerSamplingImageData[];
}

export interface IConsumerSamplingRepository {
    GetConsumerSamplingList(credentials: IConsumerSamplingListCredentials): Promise<ConsumerSamplingEntity[]>;
    ConsumerSamplingDetails(credentials: IConsumerSamplingDetailsCredentials): Promise<IConsumerSamplingDetailsFormatted>;
} 