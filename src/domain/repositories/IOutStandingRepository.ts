import { IOutStandingTotalResponse, OutstandingEntitySlabWiseList, OutstandingEntityTotal } from "../entities/Outstanding/Outstanding.entities";

export interface IOutStandingCredentials {
    dealerCode: string;
}

export interface IOutStandingSlabWiseListResponse {
    outstandingTotal: IOutStandingTotalResponse;
    slabWiseList: OutstandingEntitySlabWiseList[];
}

export interface IOutStandingRepository {
    OutStandingSlabWiseList(credentials: IOutStandingCredentials): Promise<IOutStandingSlabWiseListResponse>;
}