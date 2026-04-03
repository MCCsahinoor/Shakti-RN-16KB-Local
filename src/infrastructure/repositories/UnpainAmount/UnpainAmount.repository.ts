import { OutstandingEntitySlabWiseList, OutstandingEntityTotal } from '../../../domain/entities/Outstanding/Outstanding.entities';
import { IOutStandingCredentials, IOutStandingRepository, IOutStandingSlabWiseListResponse } from '../../../domain/repositories/IOutStandingRepository';
import { ALL_ENDPOINTS } from '../../adopter/Endpoints/endpoint';
import { PrivateHTTP } from '../../adopter/http/PrivateHttp';
import { CREATE_FORMDATA } from '../../services/network/network';
import { IOutStandingSlabWiseListRowResponse } from './UnpainAmount.interface';

export class OutStandingRepository implements IOutStandingRepository {
    private readonly privateHttp: PrivateHTTP;

    constructor() {
        this.privateHttp = new PrivateHTTP({ allowHeaders: true });
    }

    async OutStandingSlabWiseList(credentials: IOutStandingCredentials): Promise<IOutStandingSlabWiseListResponse> {
        const formData = credentials ? CREATE_FORMDATA(credentials) : null;
        const res = await this.privateHttp.post<IOutStandingSlabWiseListRowResponse[]>(ALL_ENDPOINTS.OutStandingSlabWiseList, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
        const mainData = res.data;
        return {
            outstandingTotal: mainData ? new OutstandingEntityTotal(mainData).OutstandingIntoJSON() : new OutstandingEntityTotal([]).OutstandingIntoJSON(),
            slabWiseList: mainData ? mainData
                .filter(item => item.seq !== "0")
                .sort((a, b) => parseInt(a.seq) - parseInt(b.seq))
                .map(item => (new OutstandingEntitySlabWiseList(item))) : []
        };
    }
}

