import { DailyInvoiceMailEntities } from "../entities/Auth/DailyInvoiceMai";
import { DeviceDetails } from "../entities/Auth/DeviceDetails";

export interface LoginResponse {
  "validYN": string,
  "DealerMobileNo": string,
  "DealerName": string,
  "msg": string,
  "SendOtp": string,
  "DealerType": string
}

export interface LoginCredentials {
  DealerCode: string;
  MobileNo: string;
}

export interface UserRegisterOTPValidate {
  UserId: string,
  DealerCode: string,
  DealerName: string,
  DealerMobileNo: string,
  Model: string,
  Cordova: string,
  Platform: string,
  Version: string,
  Name: string,
  OTP: string,
  DealerType: string
}

export interface UserRegisterOTPValidateResponse {
  "ValidUserYN": string,
  "msg": string,
}

export interface UserLoginValidate {
  UserId: string,
  Password: string,
  VersionCode: string,
}

export interface DeviceInfoResponse {
  deviceInfo: DeviceDetails[]
}

export interface I_User_Details_Store {
  default_dlr_code: string,
  default_dlr_group: string,
  default_dlr_name: string,
  userGroupCode: string,
  userFullName: string,
  userDesignation: string,
  userMobileNo: string,
  userId: string,
  UserId?: string,
  cust_sub_type: string,
  userDepot: string,
  userMailId: string,
  eSambandhApplicable: string,
  dealerCode: string,
  distributorYN: string,
  gift_address_updated_yn: string
}

export interface CheckSessionAndMsgCount {
  UserId: string,
}

export interface CheckSessionAndMsgCountResponse {
  MsgCount: string,
  ValidSession: string,
  WhatsAppConsentCount: string,
  gift_survey_yn: string,
  msgCountPromo: string,
}

export interface I_DeleteDeviceRegistrationResponse {
  NoOfRecord: number,
  Msg: string,
  ValidUserYN: string,
  data: any
}

export interface I_ResetPasswordResponse {
  NoOfRecord: number,
  Msg: string,
  ValidUserYN: string,
  data: any
}

export interface I_AppVersionUpdate {
  Version: string,
}

export interface I_AppVersionUpdateResponse {
  NoOfRecord: number,
  Msg: string,
  ValidUserYN: string,
}
export interface I_App_Version_Get_New_Request {
  Version: string,
  Platform: string,
}
export interface I_App_Version_Get_New_Response {
  NoOfRecord: number,
  Msg: string,
  ValidUserYN: string,
}

export interface I_DailyInvoiceMail {
  dlr_code: string,
}

export interface I_DailyInvoiceMailFinalResponse {
  NoOfRecord: number,
  Msg: string,
  ValidUserYN: string,
  data: DailyInvoiceMailEntities[]
}

export interface I_DailyInvoiceMailUpdate {
  dlr_code: string,
  UserId: string,
  mail_id_old: string,
  mail_id_new: string,
}

export interface I_DailyInvoiceMailUpdateResponse {
  NoOfRecord: number,
  Msg: string,
  ValidUserYN: string,
}

export interface IAuthRepository {
  userRegistration(credentials: LoginCredentials): Promise<LoginResponse>;
  userOTPValidation(credentials: UserRegisterOTPValidate): Promise<UserRegisterOTPValidateResponse>;
  userDeviceInfo(): Promise<DeviceInfoResponse>;
  userLogin(data: UserLoginValidate): Promise<any>;
  checkSessionAndMsgCount(credentials: CheckSessionAndMsgCount): Promise<CheckSessionAndMsgCountResponse>;
  deleteDeviceRegistration(): Promise<I_DeleteDeviceRegistrationResponse>;
  resetPassword(credentials: any): Promise<I_ResetPasswordResponse>;
  // TOKEN
  storeUserToken(userToken: string): boolean;
  getUserToken(): string | null;
  clearUserToken(): boolean;
  // USER DETAILS
  storeUserDetails(userDetails: I_User_Details_Store): boolean;
  getUserDetails(): I_User_Details_Store | null;
  // APP VERSION UPDATE
  getAppVersionUpdate(data: I_AppVersionUpdate): Promise<I_AppVersionUpdateResponse>; 
  //ios Version Check
  AppVersionGetNew(data: I_App_Version_Get_New_Request): Promise<I_App_Version_Get_New_Response>;
  // Daily Invoice Mail
  DailyInvoiceMail(mailData: I_DailyInvoiceMail): Promise<I_DailyInvoiceMailFinalResponse>;
  DailyInvoiceMailUpdate(mailData: I_DailyInvoiceMailUpdate): Promise<I_DailyInvoiceMailUpdateResponse>;
} 
