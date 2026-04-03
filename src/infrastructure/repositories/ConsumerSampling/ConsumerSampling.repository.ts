import { ConsumerSamplingEntity, IConsumerSamplingResponse } from '../../../domain/entities/ConsumerSampling/ConsumerSampling.entities';
import { ConsumerSamplingDetails } from '../../../domain/entities/ConsumerSampling/ConsumerSamplingDetails.entities';
import { ConsumerSamplingImageData, ConsumerSamplingProduct } from '../../../domain/entities/ConsumerSampling/ConsumerSamplingProduct.entities';
import { IConsumerSamplingDetailsCredentials, IConsumerSamplingDetailsFormatted, IConsumerSamplingListCredentials, IConsumerSamplingRepository } from '../../../domain/repositories/IConsumerSamplingRepository';
import { ALL_ENDPOINTS } from '../../adopter/Endpoints/endpoint';
import { PrivateHTTP } from '../../adopter/http/PrivateHttp';
import { PublicHTTP } from '../../adopter/http/PublicHttp';
import { CREATE_FORMDATA } from '../../services/network/network';
import { IConsumerSamplingDetailsResponse } from './ConsumerSampling.interface';

export class ConsumerSamplingRepository implements IConsumerSamplingRepository {
    private readonly publicHttp: PublicHTTP;
    private readonly privateHttp: PrivateHTTP;

    constructor() {
        this.publicHttp = new PublicHTTP();
        this.privateHttp = new PrivateHTTP({ allowHeaders: true });
    }

    async GetConsumerSamplingList(credentials: IConsumerSamplingListCredentials): Promise<ConsumerSamplingEntity[]> {
        const formData = credentials ? CREATE_FORMDATA(credentials) : null;
        const res = await this.privateHttp.post<IConsumerSamplingResponse[]>(ALL_ENDPOINTS.ConsumerSamplingList, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
        const mainData = res.data;
        return mainData ? mainData.map((item: IConsumerSamplingResponse) => new ConsumerSamplingEntity(item)) : [];
    }

    async ConsumerSamplingDetails(credentials: IConsumerSamplingDetailsCredentials): Promise<IConsumerSamplingDetailsFormatted> {
        const formData = credentials ? CREATE_FORMDATA(credentials) : null;
        const res = await this.privateHttp.post<IConsumerSamplingDetailsResponse>(ALL_ENDPOINTS.ConsumerSamplingDetails, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
        const mainData = res.data;
        if (!Array.isArray(mainData)) {
            return {
                details: [],
                product: [],
                images: []
            };
        }
        return {
            details: mainData.find((item: { Key: string; Value: any[] }) => item.Key === 'Table0')?.Value?.map((item: any) => new ConsumerSamplingDetails(item)) || [],
            product: mainData.find((item: { Key: string; Value: any[] }) => item.Key === 'Table1')?.Value?.map((item: any) => new ConsumerSamplingProduct(item)) || [],
            images: mainData.find((item: { Key: string; Value: any[] }) => item.Key === 'Table2')?.Value?.map((item: any) => new ConsumerSamplingImageData(item)) || [],
        }
    }
}