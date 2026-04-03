export interface I_Dealer_Scratch_card_Update_Scratch_Request {
    HdrId: number;
}
export interface I_Get_Dealer_Scratch_card_Get_Consumed_Request {
    FDate: string;
    TDate: string;
}

export interface IRewardProgrammingRepository {
    DealerScratchcardGetPending(): Promise<any>;
    DealerScratchcardUpdateScratch(data: I_Dealer_Scratch_card_Update_Scratch_Request): Promise<any>
    GetDealerScratchcardGetConsumed(data: I_Get_Dealer_Scratch_card_Get_Consumed_Request): Promise<any>
}