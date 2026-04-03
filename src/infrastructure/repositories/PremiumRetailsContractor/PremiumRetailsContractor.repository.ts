
import { CurrentListEntity } from '../../../domain/entities/PremiumRetailsContractor/currentList.entities';
import { PendingListEntity } from '../../../domain/entities/PremiumRetailsContractor/pendingList.entities';
import { IPremiumRetailsContractorAcceptRejectCredentials, IPremiumRetailsContractorAcceptRejectResponse, IPremiumRetailsContractorCredentials, IPremiumRetailsContractorRepository, IPremiumRetailsContractorRes } from '../../../domain/repositories/IPremiumRetailsContractorRepository';
import { ALL_ENDPOINTS } from '../../adopter/Endpoints/endpoint';
import { PrivateHTTP } from '../../adopter/http/PrivateHttp';
import { CREATE_FORMDATA } from '../../services/network/network';
import { IPremiumRetailsContractorResponse, InsertPremierRetailContractorAcceptRejectResponse } from './PremiumRetailsContractor.interface';

export class PremiumRetailsContractorRepository implements IPremiumRetailsContractorRepository {
    private readonly privateHttp: PrivateHTTP;

    constructor() {
        this.privateHttp = new PrivateHTTP({ allowHeaders: true });
    }

    async PremiumRetailsContractorList(credentials: IPremiumRetailsContractorCredentials): Promise<IPremiumRetailsContractorRes> {
        const formData = credentials ? CREATE_FORMDATA(credentials) : null;
        const res = await this.privateHttp.post<IPremiumRetailsContractorResponse>(ALL_ENDPOINTS.PremiumRetailsContractor, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
        const mainData = res.data;
        return {
            pendingList: mainData && mainData.PainterList ? mainData.PainterList.map((item: any) => new PendingListEntity(item)) : [],
            currentList: mainData && mainData.AcceptRejectList ? mainData.AcceptRejectList.map((item: any) => new CurrentListEntity(item)) : [],
        };
    }

    async InsertPremierRetailContractorAcceptReject(credentials: IPremiumRetailsContractorAcceptRejectCredentials): Promise<IPremiumRetailsContractorAcceptRejectResponse> {
        const res = await this.privateHttp.post<InsertPremierRetailContractorAcceptRejectResponse>(ALL_ENDPOINTS.InsertPremierRetailContractorAcceptReject, {}, { params: credentials });
        const mainData = res.data;
        return {
            NoOfRecord: mainData?.NoOfRecord || 0,
            Msg: mainData?.Msg.en || '',
            isValidUser: mainData?.UserValid.ValidUserYN || '',
        };
    }
}