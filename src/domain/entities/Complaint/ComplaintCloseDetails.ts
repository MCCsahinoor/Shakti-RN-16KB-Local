export interface IComplaintCloseDetails {
  ComplaintId: string;
  FeedbackRate: string;
  amc_status: string;
  cmp_closed_date: string;
  cmp_closed_time: string;
  cmp_complaint_date: string;
  cmp_complaint_time: string;
  cmp_defect_in: string;
  cmp_defect_type_txt: string;
  complaint_date: string;
  dealer_code: string;
  dealer_name: string;
  depot_code: string;
  depot_name: string;
  rate?: string;
}

export interface ComplaintCloseDetailsResponse {
  UserValid: {ValidUserYN: string};
  NoOfRecord: number;
  Ds: Array<{
    Key: string;
    Value: Array<IComplaintCloseDetails>;
  }>;
}

export interface ComplaintCloseDetailsResult {
  result: IComplaintCloseDetails[];
  isValid: boolean;
}

export class ComplaintCloseDetails implements IComplaintCloseDetails {
  ComplaintId: string = '';
  FeedbackRate: string = '';
  amc_status: string = '';
  cmp_closed_date: string = '';
  cmp_closed_time: string = '';
  cmp_complaint_date: string = '';
  cmp_complaint_time: string = '';
  cmp_defect_in: string = '';
  cmp_defect_type_txt: string = '';
  complaint_date: string = '';
  dealer_code: string = '';
  dealer_name: string = '';
  depot_code: string = '';
  depot_name: string = '';
  rate?: string = '';

  constructor(data: Partial<IComplaintCloseDetails>) {
    Object.assign(this, data);
  }

  static processResponse(
    response: ComplaintCloseDetailsResponse,
  ): ComplaintCloseDetailsResult {
    if (
      !response?.UserValid?.ValidUserYN ||
      response.UserValid.ValidUserYN !== 'Y' ||
      response.NoOfRecord <= 0
    ) {
      return {result: [], isValid: false};
    }
    return {
      result: response.Ds[0].Value,
      isValid: response.UserValid.ValidUserYN === 'Y',
    };
  }
}
