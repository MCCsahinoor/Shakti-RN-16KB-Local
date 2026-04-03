import {
  SalesTeamAccountType,
  SalesTeamIdBaicInformation,
  SalesTeamIdProofList,
} from '../entities/SalesTeam/SalesTeamDetailsData';

export interface I_SalesTeamList_Request {
  UserId: string;
}

export interface I_SalesTeamDetailsList_Request {
  DstId: string;
}

export interface I_SalesTeamDetails_Submit_Request {
  JsonData: any;
  JsonDocs: any;
}

export interface ISalesTeamDetailsDataAll {
  NoOfRecord: number;
  Msg: string;
  ValidUserYN: string;
  SalesTeamIdProofListData: SalesTeamIdProofList[];
  SalesTeamAccountTypeData: SalesTeamAccountType[];
  SalesTeamBasicInformation: SalesTeamIdBaicInformation[];
}

export interface ISalesTeamFinalSubmit {
  NoOfRecord: number;
  data: any;
  Msg: string;
  ValidUserYN: string;
}

export interface ISalesTeamListRepository {
  getSalesTeamList(data: I_SalesTeamList_Request): Promise<any>;
  getSalesTeamDetails(data: I_SalesTeamDetailsList_Request): Promise<any>;
  getSalesTeamDetailsSubmit(
    data: I_SalesTeamDetails_Submit_Request,
  ): Promise<any>;
}
