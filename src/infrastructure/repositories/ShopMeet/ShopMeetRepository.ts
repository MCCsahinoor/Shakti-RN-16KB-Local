import {ALL_ENDPOINTS} from '../../adopter/Endpoints/endpoint';
import {PrivateHTTP} from '../../adopter/http/PrivateHttp';
import {getHeaders} from '../../services/network/network';
import {
  IFocConfirmationParams,
  IGetBDMeetDetailsParams,
  IGetDGMeetDetailParams,
  IGetDGMeetListParams,
  IShopMeetRepository,
} from '../../../domain/repositories/IShopMeetRepository';
import {MeetLovResponse} from '../../../domain/entities/ShopMeet/MeetLovResponse.entities';
import {DGMeetListResponse} from '../../../domain/entities/ShopMeet/DGMeetListResponse.entities';
import {DGMeetDetailResponse} from '../../../domain/entities/ShopMeet/DGMeetDetailResponse.entities';
import {BDMeetDetailsResponse} from '../../../domain/entities/ShopMeet/BDMeetDetailsResponse.entities';

interface IBillingInfoResponse {
  Msg?: {en: string};
  UserValid: {
    ValidUserYN: string;
  };
  NoOfRecord: number;
  Ds: Array<{
    Key: string;
    Value: any[];
  }>;
}

export class ShopMeetRepository implements IShopMeetRepository {
  private readonly privateHttp: PrivateHTTP;

  constructor() {
    this.privateHttp = new PrivateHTTP();
  }

  async getMeetLov(): Promise<MeetLovResponse> {
    const res = await this.privateHttp.get<IBillingInfoResponse>(
      ALL_ENDPOINTS.Get_MeetLov,
      {},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new MeetLovResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new MeetLovResponse([]);
    }

    // Return MeetLovResponse entity with DS[0] data
    return new MeetLovResponse(res.data.Ds);
  }

  async getDGMeetList(
    params: IGetDGMeetListParams,
  ): Promise<DGMeetListResponse> {
    const res = await this.privateHttp.get<IBillingInfoResponse>(
      ALL_ENDPOINTS.Get_DG_MeetList,
      {params},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new DGMeetListResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new DGMeetListResponse([]);
    }

    return new DGMeetListResponse(res.data.Ds);
  }

  async getDGMeetDetail(
    params: IGetDGMeetDetailParams,
  ): Promise<DGMeetDetailResponse> {
    const res = await this.privateHttp.get<IBillingInfoResponse>(
      ALL_ENDPOINTS.Get_DG_MeetDetail,
      {params},
    );
    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new DGMeetDetailResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new DGMeetDetailResponse([]);
    }

    return new DGMeetDetailResponse(res.data.Ds);
  }

  async getBDMeetDetails(params: any): Promise<BDMeetDetailsResponse> {
    const res = await this.privateHttp.get<IBillingInfoResponse>(
      ALL_ENDPOINTS.Get_BD_MeetDetails,
      {params},
    );

    console.log('BD Meet Raw response:', res?.data?.Ds);

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new BDMeetDetailsResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new BDMeetDetailsResponse([]);
    }

    return new BDMeetDetailsResponse(res.data.Ds);
  }

  async fOCConfirmation(params: IFocConfirmationParams): Promise<any> {
    const res = await this.privateHttp.get<IBillingInfoResponse>(
      ALL_ENDPOINTS.FOCConfirmation,
      {params, ...getHeaders()},
    );
    return {
      Msg: res?.data?.Msg?.en || '',
      ValidUserYN: res?.data?.UserValid?.ValidUserYN || '',
      NoOfRecord: res?.data?.NoOfRecord || 0,
    };
  }
}
