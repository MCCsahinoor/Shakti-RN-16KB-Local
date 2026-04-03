export interface IComplaintRepository {
  getCBMachineList(params: IGetCBMachineListParams): Promise<any>;
  getComplaintOpenCallList(
    params: IGetComplaintOpenCallListParams,
  ): Promise<any>;
  getCBMachineDetails(params: IGetCBMachineDetailsParams): Promise<any>;
  InsertCBComplaint(params: IInsertCBComplaintParams): Promise<any>;
  GetComplaintCloseDetails(
    params: IGetComplaintCloseDetailsParams,
  ): Promise<any>;
  InsertCBComplaintRating(params: IInsertCBComplaintRatingParams): Promise<any>;
  GetComplaintOpenCallDetails(
    params: IGetComplaintOpenCallDetailsParams,
  ): Promise<any>;
}

export interface IGetCBMachineListParams {
  dlrCode: string;
}

export interface IGetComplaintOpenCallListParams {
  dlrCode: string;
}

export interface IGetCBMachineDetailsParams {
  dlrCode: string;
  BookingID: string;
}

export interface IInsertCBComplaintParams {
  bookingId: string;
  complaintType: string;
  complaintSubType: string;
  ComplaintDesc: string;
  DealerCode: string;
  AMCStatus: string;
  AMCType: string | null;
}

export interface IGetComplaintCloseDetailsParams {
  dlrCode: string;
  BookingID: string;
}

export interface IInsertCBComplaintRatingParams {
  complaintId: string;
  bookingId: string;
  rating: string;
}

export interface IGetComplaintOpenCallDetailsParams {
  complaintId: string;
}
