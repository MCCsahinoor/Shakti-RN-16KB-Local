export interface IComplaintOpenCallDetails {
  ComplaintId: string;
  cmp_booking_id: string;
  cmp_instl_location: string;
  cmp_defect_in: string;
  cmp_defect_type: string;
  cmp_complaint_date: string;
  cmp_complaint_time: string;
  cmp_defect_type_txt: string;
  amc_status: string;
}

export interface IComplaintOpenCallEngineerDetails {
  usp_first_name: string;
  usp_desig: string;
  usp_mobile: string;
}

export interface IComplaintOpenCallVisitDetails {
  visitDate: string;
  visitInTime: string;
  visitOutTime: string;
}

export interface ComplaintOpenCallDetailsResponse {
  UserValid: {ValidUserYN: string};
  NoOfRecord: number;
  Ds: Array<{
    Key: string;
    Value: Array<
      | IComplaintOpenCallDetails
      | IComplaintOpenCallEngineerDetails
      | IComplaintOpenCallVisitDetails
    >;
  }>;
}

export interface ComplaintOpenCallDetailsResult {
  complaintDetails: IComplaintOpenCallDetails[];
  engineerDetails: IComplaintOpenCallEngineerDetails[];
  visitDetails: IComplaintOpenCallVisitDetails[];
  isValid: boolean;
}

export class ComplaintOpenCallDetails implements IComplaintOpenCallDetails {
  ComplaintId: string = '';
  cmp_booking_id: string = '';
  cmp_instl_location: string = '';
  cmp_defect_in: string = '';
  cmp_defect_type: string = '';
  cmp_complaint_date: string = '';
  cmp_complaint_time: string = '';
  cmp_defect_type_txt: string = '';
  amc_status: string = '';

  constructor(data: Partial<IComplaintOpenCallDetails>) {
    Object.assign(this, {
      ...data,
    });
  }

  static processResponse(
    response: ComplaintOpenCallDetailsResponse,
  ): ComplaintOpenCallDetailsResult {
    if (
      !response?.UserValid?.ValidUserYN ||
      response.UserValid.ValidUserYN !== 'Y' ||
      response.NoOfRecord <= 0
    ) {
      return {
        complaintDetails: [],
        engineerDetails: [],
        visitDetails: [],
        isValid: false,
      };
    }

    const complaintDetails =
      (response.Ds.find(ds => ds.Key === 'Tabel0')
        ?.Value as IComplaintOpenCallDetails[]) || [];
    const engineerDetails =
      (response.Ds.find(ds => ds.Key === 'Tabel1')
        ?.Value as IComplaintOpenCallEngineerDetails[]) || [];
    const visitDetails =
      (response.Ds.find(ds => ds.Key === 'Tabel2')
        ?.Value as IComplaintOpenCallVisitDetails[]) || [];

    return {
      complaintDetails,
      engineerDetails,
      visitDetails,
      isValid: response.UserValid.ValidUserYN === 'Y',
    };
  }
}
