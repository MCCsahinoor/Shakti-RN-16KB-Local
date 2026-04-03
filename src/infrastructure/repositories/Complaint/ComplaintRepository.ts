import {
  CBMachineDetails,
  CBMachineDetailsResult,
  CBMachineDetailsResponse,
} from '../../../domain/entities/Complaint/CBMachineDetails';
import {
  CBMachineList,
  CBMachineListResponse,
  CBMachineListResult,
} from '../../../domain/entities/Complaint/CBMachineList';
import {ComplaintCloseDetails} from '../../../domain/entities/Complaint/ComplaintCloseDetails';
import {ComplaintCloseDetailsResponse} from '../../../domain/entities/Complaint/ComplaintCloseDetails';
import {
  ComplaintOpenCallDetails,
  ComplaintOpenCallDetailsResponse,
} from '../../../domain/entities/Complaint/ComplaintOpenCallDetails';
import {
  ComplaintOpenCallList,
  ComplaintOpenCallListResponse,
  ComplaintOpenCallListResult,
} from '../../../domain/entities/Complaint/ComplaintOpenCallList';
import {
  IGetCBMachineListParams,
  IGetComplaintOpenCallListParams,
  IGetCBMachineDetailsParams,
  IInsertCBComplaintParams,
  IGetComplaintCloseDetailsParams,
  IInsertCBComplaintRatingParams,
  IGetComplaintOpenCallDetailsParams,
  IComplaintRepository,
} from '../../../domain/repositories/IComplaintRepository';
import {ALL_ENDPOINTS} from '../../adopter/Endpoints/endpoint';
import {PrivateHTTP} from '../../adopter/http/PrivateHttp';
import {getHeaders} from '../../services/network/network';

export class ComplaintRepository implements IComplaintRepository {
  private readonly privateHttp: PrivateHTTP;

  constructor() {
    this.privateHttp = new PrivateHTTP();
  }

  async getCBMachineList(
    params: IGetCBMachineListParams,
  ): Promise<CBMachineListResult> {
    const response = await this.privateHttp.get(
      ALL_ENDPOINTS.GetCBMachineList,
      {
        params,
      },
    );
    return response?.data
      ? CBMachineList.processResponse(response.data as CBMachineListResponse)
      : {result: [], isValid: false};
  }

  async getComplaintOpenCallList(
    params: IGetComplaintOpenCallListParams,
  ): Promise<ComplaintOpenCallListResult> {
    const response = await this.privateHttp.get(
      ALL_ENDPOINTS.GetComplaintOpenCallList,
      {
        params,
      },
    );
    return response?.data
      ? ComplaintOpenCallList.processResponse(
          response.data as ComplaintOpenCallListResponse,
        )
      : {result: [], isValid: false};
  }

  async getCBMachineDetails(
    params: IGetCBMachineDetailsParams,
  ): Promise<CBMachineDetailsResult> {
    const response = await this.privateHttp.get(
      ALL_ENDPOINTS.GetCBMachineDetails,
      {params},
    );
    return response?.data
      ? CBMachineDetails.processResponse(
          response.data as CBMachineDetailsResponse,
        )
      : {
          bookingDetails: [],
          complaintTypes: [],
          complaintSubTypes: [],
          onlyTypes: [],
          isValid: false,
        };
  }

  async InsertCBComplaint(params: IInsertCBComplaintParams): Promise<any> {
    const response = await this.privateHttp.get<any>(
      ALL_ENDPOINTS.InsertCBComplaint,
      {params, ...getHeaders()},
    );
    return {
      Msg: response?.data?.Msg?.en || '',
      ValidUserYN: response?.data?.UserValid?.ValidUserYN || '',
      NoOfRecord: response?.data?.NoOfRecord || 0,
    };
  }

  async GetComplaintCloseDetails(
    params: IGetComplaintCloseDetailsParams,
  ): Promise<any> {
    const response = await this.privateHttp.get(
      ALL_ENDPOINTS.GetComplaintCloseDetails,
      {params},
    );
    return response?.data
      ? ComplaintCloseDetails.processResponse(
          response.data as ComplaintCloseDetailsResponse,
        )
      : {result: [], isValid: false};
  }

  async InsertCBComplaintRating(
    params: IInsertCBComplaintRatingParams,
  ): Promise<any> {
    const response = await this.privateHttp.get<any>(
      ALL_ENDPOINTS.InsertCBComplaintRating,
      {params, ...getHeaders()},
    );
    return {
      Msg: response?.data?.Msg?.en || '',
      ValidUserYN: response?.data?.UserValid?.ValidUserYN || '',
      NoOfRecord: response?.data?.NoOfRecord || 0,
    };
  }

  async GetComplaintOpenCallDetails(
    params: IGetComplaintOpenCallDetailsParams,
  ): Promise<any> {
    const response = await this.privateHttp.get(
      ALL_ENDPOINTS.GetComplaintOpenCallDetails,
      {params},
    );

    return response?.data
      ? ComplaintOpenCallDetails.processResponse(
          response.data as ComplaintOpenCallDetailsResponse,
        )
      : {
          complaintDetails: [],
          engineerDetails: [],
          visitDetails: [],
          isValid: false,
        };
  }
}

export default ComplaintRepository;
