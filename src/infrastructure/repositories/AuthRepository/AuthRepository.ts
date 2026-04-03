import {
  CheckSessionAndMsgCount,
  CheckSessionAndMsgCountResponse,
  DeviceInfoResponse,
  I_App_Version_Get_New_Request,
  I_App_Version_Get_New_Response,
  I_AppVersionUpdate,
  I_AppVersionUpdateResponse,
  I_DailyInvoiceMail,
  I_DailyInvoiceMailFinalResponse,
  I_DailyInvoiceMailUpdate,
  I_DailyInvoiceMailUpdateResponse,
  I_DeleteDeviceRegistrationResponse,
  I_ResetPasswordResponse,
  I_User_Details_Store,
  IAuthRepository,
  LoginCredentials,
  LoginResponse,
  UserLoginValidate,
  UserRegisterOTPValidate,
  UserRegisterOTPValidateResponse,
} from '../../../domain/repositories/IAuthRepository';
import {PublicHTTP} from '../../adopter/http/PublicHttp';
import LocalStorageHelper from '../../adopter/localStorage/LocalStorageHelper';
import {ALL_ENDPOINTS} from '../../adopter/Endpoints/endpoint';
import {
  DeviceDetails,
  IDeviceDetailsProps,
} from '../../../domain/entities/Auth/DeviceDetails';
import {
  I_DailyInvoiceMailResponse,
  I_DeleteDeviceRegistration,
  I_SessionStatus,
  I_UserLoginDetails,
} from './AuthRepository.interface';
import {PrivateHTTP} from '../../adopter/http/PrivateHttp';
import {DailyInvoiceMailEntities} from '../../../domain/entities/Auth/DailyInvoiceMai';

export class AuthRepository implements IAuthRepository {
  private readonly publicHttp: PublicHTTP;
  private readonly privateHttp: PrivateHTTP;
  private readonly privateHttpWithHeaders: PrivateHTTP;
  private readonly userTokenKey: string = 'UserToken';
  private readonly userDetailsKey: string = 'UserDetails';

  constructor() {
    this.publicHttp = new PublicHTTP();
    this.privateHttp = new PrivateHTTP({allowHeaders: false});
    this.privateHttpWithHeaders = new PrivateHTTP({allowHeaders: true});
  }

  // GET REGISTER USER DETAILS
  async userRegistration(
    credentials: LoginCredentials,
  ): Promise<LoginResponse> {
    const res = await this.publicHttp.get<any>(ALL_ENDPOINTS.CheckDealerCode, {
      params: credentials,
    });
    console.log('reg===>', res);
    return {
      validYN: res.data?.validYN,
      DealerMobileNo: res.data?.DealerMobileNo,
      DealerName: res.data?.DealerName,
      msg: res.data?.msg,
      SendOtp: res.data?.SendOtp,
      DealerType: res.data?.DealerType,
    };
  }

  // VALIDATE OTP FOR USER REGISTRATION
  async userOTPValidation(
    credentials: UserRegisterOTPValidate,
  ): Promise<UserRegisterOTPValidateResponse> {
    const res = await this.publicHttp.get<any>(ALL_ENDPOINTS.ValidateOTP, {
      params: credentials,
    });
    return {
      ValidUserYN: res.data?.ValidUserYN,
      msg: res.data?.msg,
    };
  }

  // GET DEVICE INFO
  async userDeviceInfo(): Promise<DeviceInfoResponse> {
    const res = await this.publicHttp.get<any>(ALL_ENDPOINTS.GetDeviceInfo);
    return {
      deviceInfo:
        res.data &&
        res.data.length > 0 &&
        res.data[0] &&
        res.data[0].Value?.length > 0 &&
        res.data[0].Value.map((eachResTen: IDeviceDetailsProps) => {
          return new DeviceDetails(eachResTen);
        }),
    };
  }

  // VALIDATE USER LOGIN
  async userLogin(credentials: UserLoginValidate): Promise<any> {
    const res = await this.publicHttp.get<I_UserLoginDetails>(
      ALL_ENDPOINTS.ValidateUserLogin,
      {params: credentials},
    );
    return {
      authToken: res.data?.authToken,
      ValidUserYN: res.data?.ValidUserYN,
      msg: res.data?.msg.en,
      usp_user_id: res.data?.usp_user_id,
      fullName: res.data?.fullName,
      userMobileNo: res.data?.userMobile,
      userMailId: res.data?.userMail,
      // menu: res.data?.menu
      userGroupCode: res.data?.userGroupCode,
      userDesignation: res.data?.userDesig,
      userTrackableYN: res.data?.userTrackableYN,
      distributorYN: res.data?.distributorYN,
      adMdYN: res.data?.adMdYN,
      default_dlr_code: res.data?.default_dlr,
      userDepot: res.data?.userDepot,
      userLov: res.data?.userLov,
      dlrAcLink: res.data?.dlrAcLink,
      bdFinYear: res.data?.bdFinYear,
      // mobileMenu: res.data?.mobileMenu,
      WhatsAppConsentCount: res.data?.WhatsAppConsentCount,
      cust_type: res.data?.cust_type,
      gift_survey_yn: res.data?.gift_survey_yn,
      wssd_id: res.data?.wssd_id,
      dlr_code: res.data?.dlr_code,
      access_level: res.data?.access_level,
      msgCountPromo: res.data?.msgCountPromo
        ? Number(res.data?.msgCountPromo)
        : 0,
      default_dlr_grp: res.data?.default_dlr_grp,
      default_dlr_name: res.data?.default_dlr_name,
      amazon_addr_yn: res.data?.amazon_addr_yn,
      esam2VisibleYN: res.data?.esam2VisibleYN,
      cust_sub_type: res.data?.cust_sub_type,
      sub_dlr_kyc_yn: res.data?.sub_dlr_kyc_yn,
      gift_address_updated_yn:
        res.data?.gift_address_updated_yn &&
        res.data?.gift_address_updated_yn[0] &&
        res.data?.gift_address_updated_yn[0].gift_address_updated_yn
          ? res.data?.gift_address_updated_yn[0].gift_address_updated_yn
          : 'N',
    };
  }

  // CHECK SESSION AND MSG COUNT
  async checkSessionAndMsgCount(
    credentials: CheckSessionAndMsgCount,
  ): Promise<CheckSessionAndMsgCountResponse> {
    const res = await this.privateHttp.get<I_SessionStatus>(
      ALL_ENDPOINTS.CheckSessionAndMsgCount,
      {params: credentials},
    );
    return {
      MsgCount: res.data?.MsgCount || '',
      ValidSession: res.data?.ValidSession || '',
      WhatsAppConsentCount: res.data?.WhatsAppConsentCount || '',
      gift_survey_yn: res.data?.gift_survey_yn || '',
      msgCountPromo: res.data?.msgCountPromo || '',
    };
  }

  // DELETE DEVICE REGISTRATION
  async deleteDeviceRegistration(): Promise<I_DeleteDeviceRegistrationResponse> {
    const res =
      await this.privateHttpWithHeaders.post<I_DeleteDeviceRegistration>(
        ALL_ENDPOINTS.DeleteDeviceRegistration,
      );
    const mainData = res.data;
    return {
      NoOfRecord: mainData?.NoOfRecord ?? 0,
      Msg: mainData?.Msg?.en ?? '',
      ValidUserYN: mainData?.UserValid.ValidUserYN ?? '',
      data: mainData?.Ds ?? null,
    };
  }

  // RESET PASSWORD
  async resetPassword(credentials: any): Promise<I_ResetPasswordResponse> {
    const res = await this.privateHttpWithHeaders.post<any>(
      ALL_ENDPOINTS.ResetPassword,
    );
    const mainData = res.data;
    return {
      NoOfRecord: mainData?.NoOfRecord ?? 0,
      Msg: mainData?.Msg?.en ?? '',
      ValidUserYN: mainData?.UserValid.ValidUserYN ?? '',
      data: mainData?.Ds ?? null,
    };
  }

  // STORE USER TOKEN
  storeUserToken(token: string): boolean {
    try {
      LocalStorageHelper.set(this.userTokenKey, token);
      return true;
    } catch {
      return false;
    }
  }

  // GET USER TOKEN
  getUserToken(): string | null {
    return LocalStorageHelper.get<string>(
      this.userTokenKey,
      'string',
    ) as string;
  }

  // CLEAR USER TOKEN
  clearUserToken(): boolean {
    try {
      LocalStorageHelper.remove(this.userTokenKey);
      return true;
    } catch {
      return false;
    }
  }

  // STORE USER DETAILS
  storeUserDetails(userDetails: I_User_Details_Store): boolean {
    try {
      LocalStorageHelper.set(this.userDetailsKey, userDetails);
      return true;
    } catch {
      return false;
    }
  }

  // GET USER DETAILS
  getUserDetails(): I_User_Details_Store | null {
    return (
      LocalStorageHelper.get<I_User_Details_Store>(
        this.userDetailsKey,
        'object',
      ) ?? null
    );
  }

  // GET APP VERSION UPDATE
  async getAppVersionUpdate(
    data: I_AppVersionUpdate,
  ): Promise<I_AppVersionUpdateResponse> {
    const res = await this.privateHttp.get<any>(
      ALL_ENDPOINTS.GetAppVersionUpdate,
      {params: data},
    );
    return {
      NoOfRecord: res.data?.NoOfRecord ?? 0,
      Msg: res.data?.Msg?.en ?? '',
      ValidUserYN: res.data?.UserValid.ValidUserYN ?? '',
    };
  }

  async AppVersionGetNew(
    data: I_App_Version_Get_New_Request,
  ): Promise<I_App_Version_Get_New_Response> {
    const res = await this.privateHttp.get<any>(
      ALL_ENDPOINTS.GetAppVersionUpdateforIOS,
      {params: data},
    );
    return {
      NoOfRecord: res.data?.NoOfRecord ?? 0,
      Msg: res.data?.Msg?.en ?? '',
      ValidUserYN: res.data?.UserValid.ValidUserYN ?? '',
    };
  }

  async DailyInvoiceMail(
    mailData: I_DailyInvoiceMail,
  ): Promise<I_DailyInvoiceMailFinalResponse> {
    const res = await this.privateHttp.get<I_DailyInvoiceMailResponse>(
      ALL_ENDPOINTS.DailyInvoiceMail,
      {params: mailData},
    );
    const mainData = res.data;
    return {
      NoOfRecord: mainData?.NoOfRecord ?? 0,
      Msg: mainData?.Msg?.en ?? '',
      ValidUserYN: mainData?.UserValid.ValidUserYN ?? '',
      data:
        mainData && mainData?.NoOfRecord > 0
          ? [new DailyInvoiceMailEntities(mainData.Ds[0].Value.Table[0])]
          : [],
    };
  }

  async DailyInvoiceMailUpdate(
    data: I_DailyInvoiceMailUpdate,
  ): Promise<I_DailyInvoiceMailUpdateResponse> {
    const res = await this.privateHttpWithHeaders.get<any>(
      ALL_ENDPOINTS.DailyInvoiceMailUpdate,
      {params: data},
    );
    const mainData = res.data;
    return {
      NoOfRecord: mainData?.NoOfRecord ?? 0,
      Msg: mainData?.Msg?.en ?? '',
      ValidUserYN: mainData?.UserValid.ValidUserYN ?? '',
    };
  }
}
