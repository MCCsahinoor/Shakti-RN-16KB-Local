export interface IComplaintOpenCallList {
  ComplaintId: string;
  cmp_defect_in: string;
  cmp_complaint_date: string;
  cmp_complaint_time: string;
  cmp_defect_type_txt: string;
  cmp_booking_id: string;
  SubDlrName: string;
  dealer_code: string;
  dealer_name: string;
  depot_code: string;
  depot_name: string;
  amc_status: string;
}

export interface ComplaintOpenCallListResponse {
  UserValid: {ValidUserYN: string};
  NoOfRecord: number;
  Ds: Array<{Value: Array<IComplaintOpenCallList>}>;
}

export interface ComplaintOpenCallListResult {
  result: IComplaintOpenCallList[];
  isValid: boolean;
}

export class ComplaintOpenCallList implements IComplaintOpenCallList {
  ComplaintId: string = '';
  cmp_defect_in: string = '';
  cmp_complaint_date: string = '';
  cmp_complaint_time: string = '';
  cmp_defect_type_txt: string = '';
  cmp_booking_id: string = '';
  SubDlrName: string = '';
  dealer_code: string = '';
  dealer_name: string = '';
  depot_code: string = '';
  depot_name: string = '';
  amc_status: string = '';

  constructor(data: Partial<IComplaintOpenCallList>) {
    Object.assign(this, {
      ...data,
    });
  }

  static processResponse(
    response: ComplaintOpenCallListResponse,
  ): ComplaintOpenCallListResult {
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
