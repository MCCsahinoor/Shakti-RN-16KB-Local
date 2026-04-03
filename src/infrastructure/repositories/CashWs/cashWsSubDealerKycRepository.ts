import {
  KycFormData,
  KycIdProofData,
} from '../../../domain/entities/SubDealerKyc/KycFormData';
import {
  I_Cash_Ws_KycForm_Request,
  I_CashWs_AadharValidate_Request,
  I_CashWs_FormDataItem,
  I_CashWs_KycForm_Reject,
  I_CashWs_Otp_Validation,
  // I_CashWsKyc_Submit_Request,
  ICashWsSubDealerKycRepository,
  IKycFormData,
} from '../../../domain/repositories/ICashWsSubDealerRepository';
import {ALL_BASE_URL} from '../../adopter/BaseUrl/BaseUrl';
import {ALL_ENDPOINTS} from '../../adopter/Endpoints/endpoint';
import {PrivateHTTP} from '../../adopter/http/PrivateHttp';
import {
  getHeaders,
  postFormDataWithImages,
} from '../../services/network/network';

export class CashWsSubDealerKycRepository
  implements ICashWsSubDealerKycRepository
{
  private readonly privateHttp: PrivateHTTP;
  private readonly privateHttpWithHeaders: PrivateHTTP;

  private readonly deviceInfo: any;
  private readonly token: any;
  private readonly userDetails: any;

  constructor() {
    this.privateHttp = new PrivateHTTP({allowHeaders: false});
    this.privateHttpWithHeaders = new PrivateHTTP({allowHeaders: true});
  }

  async getCashWsKycForm(
    data: I_Cash_Ws_KycForm_Request,
  ): Promise<IKycFormData> {
    const res = await this.privateHttp.get<any>(
      ALL_ENDPOINTS.GetDealer051cKycDetails,
      {params: data},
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

  async CashWsSubDealerKycSubmit(
    formData: I_CashWs_FormDataItem[],
  ): Promise<any> {
    try {
      const res = await postFormDataWithImages<any>(
        ALL_BASE_URL.baseUrlShakti + ALL_ENDPOINTS.InsertUpdateDealer051cKyc,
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

  async getCashWsAadharRequest(
    data: I_CashWs_AadharValidate_Request,
  ): Promise<any> {
    const res = await this.privateHttp.get<any>(
      ALL_ENDPOINTS.CashWsAadhaarOTPRequest,
      {params: data, ...getHeaders()},
    );

    return {
      Msg: res?.data?.Msg?.en || '',
      ValidUserYN: res?.data?.UserValid?.ValidUserYN || '',
      NoOfRecord: res?.data?.NoOfRecord || 0,
      ObjStr: res?.data?.ObjStr || '',
    };
  }

  async getCashWsOtpValidation(data: I_CashWs_Otp_Validation): Promise<any> {
    const res = await this.privateHttp.get<any>(
      ALL_ENDPOINTS.CashWsAadhaarOTPValidate,
      {params: data},
    );
    return {
      NoOfRecord: res?.data?.NoOfRecord || 0,
      aadharData: res.data.Ds,
    };
  }

  async getKycFormReject(data: I_CashWs_KycForm_Reject): Promise<any> {
    const res = await this.privateHttp.get<any>(
      ALL_ENDPOINTS.RejectDealer051cKycStatus,
      {params: data},
    );
    return {
      NoOfRecord: res?.data?.NoOfRecord || 0,
      Msg: res?.data?.Msg?.en || '',
      ValidUserYN: res?.data?.UserValid?.ValidUserYN || '',
    };
  }
}
