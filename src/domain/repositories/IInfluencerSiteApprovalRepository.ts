import {InfluencerSiteApprovalResponse} from '../entities/InfluencerSiteApproval/InfluencerSiteApprovalResponse.entities';

export interface IInfluencerSiteApprovalRepository {
  GetInfluencerSiteApprovalList(
    params: IInfluencerSiteApprovalParams,
  ): Promise<InfluencerSiteApprovalResponse>;
  InfluencerSiteApprovalStatusUpdate(
    params: IInfluencerSiteApprovalStatusUpdateParams,
  ): Promise<any>;
  SiteMaterialReqApprovalGetList(
    params: ISiteMaterialReqApprovalParams,
  ): Promise<any>;
  GetMaterialReqList(params: IGetMaterialReqListParams): Promise<any>;
  GetMaterialReqDtls(params: IGetMaterialReqDtlsParams): Promise<any>;
  GetMaterialReqCategoryList(): Promise<any>;
  ApproveMaterialReq(params: IApproveMaterialReqParams): Promise<any>;
}

export interface IInfluencerSiteApprovalParams {
  Status: string;
  dlr_code: string;
  searchKey: string;
}

export interface IInfluencerSiteApprovalStatusUpdateParams {
  SmId: string;
  AprvStatus: string;
  AprvRemarks: string;
}

export interface ISiteMaterialReqApprovalParams {
  Dlr_Code: string;
  mrStatus: string;
}

export interface IGetMaterialReqListParams {
  Dlr_Code: string;
  LeadId: string;
}

export interface IGetMaterialReqDtlsParams {
  lmd_id: string;
}

export interface IApproveMaterialReqParams {
  JsonData: any;
}
