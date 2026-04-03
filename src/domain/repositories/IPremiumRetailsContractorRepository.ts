import { CurrentListEntity } from "../entities/PremiumRetailsContractor/currentList.entities";
import { PendingListEntity } from "../entities/PremiumRetailsContractor/pendingList.entities";

export interface IPremiumRetailsContractorCredentials {
    dealerCode: string;
}

export interface IPremiumRetailsContractorRes {
    pendingList: PendingListEntity[];
    currentList: CurrentListEntity[];
}

export interface IPremiumRetailsContractorAcceptRejectCredentials {
    painter_guid: string;
    sf_painter_id: string;
    dealer_number: string;
    accept_yn: string;
    // UserId: string;
}

export interface IPremiumRetailsContractorAcceptRejectResponse {
    NoOfRecord: number;
    Msg: string;
    isValidUser: string;
}

export interface IPremiumRetailsContractorRepository {
    PremiumRetailsContractorList(credentials: IPremiumRetailsContractorCredentials): Promise<IPremiumRetailsContractorRes>;
    InsertPremierRetailContractorAcceptReject(credentials: IPremiumRetailsContractorAcceptRejectCredentials): Promise<IPremiumRetailsContractorAcceptRejectResponse>;
} 