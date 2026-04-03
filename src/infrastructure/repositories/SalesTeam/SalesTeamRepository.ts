import {SalesTeamData} from '../../../domain/entities/SalesTeam/SalesTeamData';
import {
  SalesTeamAccountType,
  SalesTeamIdBaicInformation,
  SalesTeamIdProofList,
} from '../../../domain/entities/SalesTeam/SalesTeamDetailsData';
import {
  // I_SalesTeam_Final_Submit,
  I_SalesTeamDetails_Submit_Request,
  I_SalesTeamDetailsList_Request,
  I_SalesTeamList_Request,
  ISalesTeamDetailsDataAll,
  ISalesTeamListRepository,
} from '../../../domain/repositories/ISalesTeamRepository';
import {ALL_ENDPOINTS} from '../../adopter/Endpoints/endpoint';
import {PrivateHTTP} from '../../adopter/http/PrivateHttp';
import {CREATE_FORMDATA} from '../../services/network/network';
import {final_Submission_Response} from './SalesTeamDetails.interface';

export class SalesTeamRepository implements ISalesTeamListRepository {
  private readonly privateHttp: PrivateHTTP;
  private readonly deviceInfo: any;
  private readonly token: any;
  private readonly userDetails: any;
  constructor() {
    this.privateHttp = new PrivateHTTP({allowHeaders: true});
  }

  async getSalesTeamList(data: I_SalesTeamList_Request): Promise<any> {
    const res = await this.privateHttp.get<any>(
      ALL_ENDPOINTS.DistributorSalesTeam_GetList,
      {params: data},
    );

    console.log('THis is team sales', res);
    const salesTeamList = res.data?.Ds?.[0]?.Value || [];
    console.log('THis is team sales data', salesTeamList);

    return {
      NoOfRecord: res.data?.NoOfRecord || 0,
      data: salesTeamList.map((item: any) => new SalesTeamData(item)),
      isValideUser: res.data?.UserValid?.ValidUserYN,
    };
  }

  async getIFSCValidation(ifsc: string): Promise<any> {
    const res = await this.privateHttp.get<any>(
      `https://ifsc.razorpay.com/${ifsc}`,
    );
    const bankDetails = res.data;
    console.log('IFSC validation response:', res.data);
    return bankDetails;
  }

  async getSalesTeamDetails(
    data: I_SalesTeamDetailsList_Request,
  ): Promise<ISalesTeamDetailsDataAll> {
    const res = await this.privateHttp.get<any>(
      ALL_ENDPOINTS.DistributorSalesTeam_GetDetail,
      {params: data},
    );
    const responseBasicData = res.data?.Ds?.[0]?.Value || [];
    const responseIdData = res.data?.Ds?.[1]?.Value || [];
    const responseAccountData = res.data?.Ds?.[2]?.Value || [];

    return {
      NoOfRecord: res.data?.NoOfRecord || 0,
      Msg: res.data?.Msg?.en ?? '',
      SalesTeamBasicInformation: responseBasicData.map(
        (item: any) => new SalesTeamIdBaicInformation(item),
      ),
      SalesTeamIdProofListData: responseIdData.map(
        (item: any) => new SalesTeamIdProofList(item),
      ),
      SalesTeamAccountTypeData: responseAccountData.map(
        (item: any) => new SalesTeamAccountType(item),
      ),
      ValidUserYN: res.data?.UserValid?.ValidUserYN,
    };
  }

  // FINAL SUBMIT SALES DETAILS
  async getSalesTeamDetailsSubmit(
    data: I_SalesTeamDetails_Submit_Request,
  ): Promise<any> {
    const formData = data ? CREATE_FORMDATA(data) : null;
    const res = await this.privateHttp.post<final_Submission_Response>(
      ALL_ENDPOINTS.DistributorSalesTeam_InsertUpdate,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      },
    );
    console.log('this is final submit response', res);

    const finalSubmit = res.data;

    return {
      NoOfRecord: res.data?.NoOfRecord || 0,
      Msg: finalSubmit?.Msg?.en ?? '',
      isValideUser: res.data?.UserValid?.ValidUserYN,
    };
  }
}
