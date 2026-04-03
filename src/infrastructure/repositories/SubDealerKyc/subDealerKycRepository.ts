import {
  KycFormData,
  KycIdProofData,
} from '../../../domain/entities/SubDealerKyc/KycFormData';
import { SubDealerKycData } from '../../../domain/entities/SubDealerKyc/SubDealerData';
import {
  I_AadharValidate_Request,
  I_FormDataItem,
  I_KycForm_Request,
  I_Otp_Validation,
  I_PanValidate_Request,
  I_SubDealerKycaadharDetails_Request,
  IKycFormData,
  ISubDealerKycRepository,
} from '../../../domain/repositories/ISubDealerKycRepository';
import { ALL_ENDPOINTS } from '../../adopter/Endpoints/endpoint';
import { PrivateHTTP } from '../../adopter/http/PrivateHttp';
import {
  getHeaders,
  postFormDataWithImages,
} from '../../services/network/network';
import { ALL_BASE_URL } from '../../adopter/BaseUrl/BaseUrl';
import { digilockerAadharDetails } from '../../../domain/entities/SubDealerKyc/digilockerAadharDetails';

export class SubDealerKycRepository implements ISubDealerKycRepository {
  private readonly privateHttp: PrivateHTTP;
  private readonly privateHttpWithHeaders: PrivateHTTP;

  // private readonly privateHttp: PrivateHTTP;
  private readonly deviceInfo: any;
  private readonly token: any;
  private readonly userDetails: any;

  constructor() {
    this.privateHttp = new PrivateHTTP({ allowHeaders: false });
    this.privateHttpWithHeaders = new PrivateHTTP({ allowHeaders: true });
  }

  async getStateList(): Promise<any> {
    const res = await this.privateHttp.get<any>(
      ALL_ENDPOINTS.GetStateMasterList,
      {},
    );
    const stateList = res.data?.Ds?.[0]?.Value || [];
    return {
      NoOfRecord: res.data?.NoOfRecord ?? 0,
      ValidUserYN: res.data?.UserValid?.ValidUserYN ?? '',
      data: stateList.map((item: any) => new SubDealerKycData(item)),
    };
  }

  async getKycForm(data: I_KycForm_Request): Promise<IKycFormData> {
    const res = await this.privateHttp.get<any>(
      ALL_ENDPOINTS.GetDealerKycDetails,
      { params: data },
    );
    const responseBasicData = res.data?.Ds?.Table || [];
    const responseIdData = res.data?.Ds?.Table1 || [];
    return {
      NoOfRecord: res.data?.NoOfRecord || 0,
      Msg: res.data?.Msg?.en ?? '',
      KycFormUserData: responseBasicData.map(
        (item: any) => new KycFormData(item),
      ),
      KycFormIdProofData: responseIdData.map(
        (item: any) => new KycIdProofData(item),
      ),
      ValidUserYN: res.data?.UserValid?.ValidUserYN,
    };
  }

  async SubDealerKycSubmit(formData: I_FormDataItem[]): Promise<any> {
    console.log('formData received in repository: ', formData);
    try {
      const res = await postFormDataWithImages<any>(
        ALL_BASE_URL.baseUrlShakti + ALL_ENDPOINTS.InsertUpdateDealerKyc,
        formData,
      );
      return {
        Msg: res.data?.Msg?.en,
        ValidUserYN: res.data?.UserValid?.ValidUserYN,
        NoOfRecord: res.data?.NoOfRecord,
      };
    } catch (err) {
      console.log('Upload failed:', err);
    }
  }

  async getAadharRequest(data: I_AadharValidate_Request): Promise<any> {
    const res = await this.privateHttp.get<any>(
      ALL_ENDPOINTS.AadhaarOTPRequest,
      { params: data, ...getHeaders() },
    );

    return {
      Msg: res?.data?.Msg?.en || '',
      ValidUserYN: res?.data?.UserValid?.ValidUserYN || '',
      NoOfRecord: res?.data?.NoOfRecord || 0,
      ObjStr: res?.data?.ObjStr || '',
    };
  }

  async getOtpValidation(data: I_Otp_Validation): Promise<any> {
    const res = await this.privateHttp.get<any>(
      ALL_ENDPOINTS.AadhaarOTPValidate,
      { params: data },
    );
    return {
      NoOfRecord: res?.data?.NoOfRecord || 0,
      aadharData: res.data.Ds,
    };
  }



  async getSubDealerKycAadharDetails(data: I_SubDealerKycaadharDetails_Request): Promise<any> {
    const res = await this.privateHttp.get<any>(
      ALL_ENDPOINTS.GetAadharKYCDetails,
      { params: data },
    );

    console.log('this is aadhar details', res);
    return {
      NoOfRecord: res?.data?.NoOfRecord || 0,
      aadharDetails: res.data.Ds
    };
  }

  async getPanRequest(params: I_PanValidate_Request): Promise<any> {
    var req = JSON.stringify(params.panNo);
    const res = await this.privateHttpWithHeaders.post<any>(
      `https://bpilmobile.bergerindia.com/mccapis/api/PanVerification`,
      req,
      {
        headers: {
          Authorization: 'Parameter 764AFD67-0E12-4B9D-83D8-91CDB467C9E6',
          'Content-Type': 'application/json; charset=utf-8',
        },
      },
    );
    const panDetails = res.data;
    console.log('panDetails:  ', panDetails);
    return {
      panDetails: panDetails.data,
      status_code: panDetails.status_code,
      message: panDetails.message,
      message_code: panDetails.message_code,
      success: panDetails.success,
    };
  }
}
