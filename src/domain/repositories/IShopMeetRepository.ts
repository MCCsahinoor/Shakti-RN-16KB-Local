import {MeetLovResponse} from '../entities/ShopMeet/MeetLovResponse.entities';
import {DGMeetListResponse} from '../entities/ShopMeet/DGMeetListResponse.entities';
import {DGMeetDetailResponse} from '../entities/ShopMeet/DGMeetDetailResponse.entities';
import {BDMeetDetailsResponse} from '../entities/ShopMeet/BDMeetDetailsResponse.entities';

export interface IShopMeetRepository {
  getMeetLov(): Promise<MeetLovResponse>;
  getDGMeetList(params: IGetDGMeetListParams): Promise<DGMeetListResponse>;
  getDGMeetDetail(
    params: IGetDGMeetDetailParams,
  ): Promise<DGMeetDetailResponse>;
  getBDMeetDetails(
    params: IGetBDMeetDetailsParams,
  ): Promise<BDMeetDetailsResponse>;
  fOCConfirmation(params: IFocConfirmationParams): Promise<any>;
}

export interface IGetDGMeetListParams {
  MeetType: string;
  FrmDt: string;
  ToDt: string;
}

export interface IGetDGMeetDetailParams {
  MeetId: string;
}

export interface IGetBDMeetDetailsParams {
  MeetId: string;
}

export interface IFocConfirmationParams {
  meet_id: string;
  painter_id: string;
  sku_code: string;
  apprv_yn: string;
}
