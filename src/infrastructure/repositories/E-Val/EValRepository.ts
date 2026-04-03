import { CNDetailsData } from "../../../domain/entities/E-Val/E-Value_CN/CNDetailsData";
import { CNListVrData } from "../../../domain/entities/E-Val/E-Value_CN/CNListVrData";
import { PendingCNData } from "../../../domain/entities/E-Val/PendingCN/PendingCNData";
import { GetSchemeListVrData } from "../../../domain/entities/E-Val/TokenEncashment/GetSchemeListVrData";
import { I_User_Details_Store } from "../../../domain/repositories/IAuthRepository";
import { DeviceInfo } from "../../../domain/repositories/IdeviceInfoRepository";
import {
    I_CN_Details_Request,
    I_CN_List_Vr_Request,
    I_Get_Scheme_List_Vr_Request,
    I_Pending_CN_List_Request,
    I_Validate_OTP_Vr_Request,
    IEValRepository
} from "../../../domain/repositories/IEValRepository";
import { ALL_ENDPOINTS } from "../../adopter/Endpoints/endpoint";
import { PrivateHTTP } from "../../adopter/http/PrivateHttp";
import LocalStorageHelper from "../../adopter/localStorage/LocalStorageHelper";

export class EValRepository implements IEValRepository {

    private readonly privateHttp: PrivateHTTP;
    private readonly deviceInfo: DeviceInfo | null;
    private readonly token: string;
    private readonly userDetails: any;

    constructor() {
        this.deviceInfo = LocalStorageHelper.get('deviceInfo', 'object') as DeviceInfo | null;
        this.token = LocalStorageHelper.get('UserToken', 'string') as string;
        this.userDetails = LocalStorageHelper.get<I_User_Details_Store>('UserDetails', 'object');
        this.privateHttp = new PrivateHTTP({ allowHeaders: true });
    }

    async CNListVr1(CNListVrListData: I_CN_List_Vr_Request): Promise<any> {
        const formattedData = {
            ...CNListVrListData,
            frm_dt: this.reformatDate(CNListVrListData.frm_dt),
            to_dt: this.reformatDate(CNListVrListData.to_dt),
        };
        const headers = {
            uuid: this.deviceInfo?.uuid || '',
            token: this.token,
            userid: this.userDetails?.UserId || '',
        };
        const res = await this.privateHttp.get<any>(
            ALL_ENDPOINTS.CNListVr1,
            {
                params: formattedData,
                headers,
            }
        );
        const CNListVrList = res.data?.Ds?.[0]?.Value || [];
        return {
            data: CNListVrList.map((item: any) => new CNListVrData(item)),
        };
    }

    async CNDetails(CNDetailsListData: I_CN_Details_Request): Promise<any> {
        const formattedData = {
            ...CNDetailsListData,
        };
        const headers = {
            uuid: this.deviceInfo?.uuid || '',
            token: this.token,
            userid: this.userDetails?.UserId || '',
        };
        const res = await this.privateHttp.get<any>(
            ALL_ENDPOINTS.CNDetailsEVal,
            {
                params: formattedData,
                headers,
            }
        );
        const CNDetailsList = res.data?.Ds?.[0]?.Value || [];
        return {
            data: CNDetailsList.map((item: any) => new CNDetailsData(item)),
        };
    }

    async PendingCNListVr1(PendingCNListData: I_Pending_CN_List_Request): Promise<any> {
        const formattedData = {
            ...PendingCNListData,
        };
        const headers = {
            uuid: this.deviceInfo?.uuid || '',
            token: this.token,
            userid: this.userDetails?.UserId || '',
        };
        const res = await this.privateHttp.get<any>(
            ALL_ENDPOINTS.PendingCNListVr1,
            {
                params: formattedData,
                headers,
            }
        );
        const PendingCNList = res.data?.Ds?.[0]?.Value || [];
        return {
            data: PendingCNList.map((item: any) => new PendingCNData(item)),
        };
    }

    async GetSchemeListVr2(EValSchemeListData: I_Get_Scheme_List_Vr_Request): Promise<any> {
        const formattedData = {
            ...EValSchemeListData,
        };

        const headers = {
            uuid: this.deviceInfo?.uuid || '',
            token: this.token,
            userid: this.userDetails?.UserId || '',
        };

        const res = await this.privateHttp.get<any>(
            ALL_ENDPOINTS.GetSchemeListVr2,
            {
                params: formattedData,
                headers,
            }
        );

        const EValSchemeData = res.data?.Ds?.[0]?.Value || [];
        const englishMessage: string = res.data?.Msg?.en || '';
        // const messageObj = res.data?.Msg || {};

        return {
            data: EValSchemeData.map((item: any) => new GetSchemeListVrData(item)),
            message: englishMessage,
            // fullMsg: messageObj    
        };
    }

    async ValidateOTPVr2(ValidateData: I_Validate_OTP_Vr_Request): Promise<any> {
        const formattedData = {
            ...ValidateData,
        };

        const headers = {
            uuid: this.deviceInfo?.uuid || '',
            token: this.token,
            userid: this.userDetails?.UserId || '',
        };

        const res = await this.privateHttp.get<any>(
            ALL_ENDPOINTS.ValidateOTPVr2,
            {
                params: formattedData,
                headers,
            }
        );
        return {
            message: res.data?.Msg?.en,
            noOfRecord: res.data?.NoOfRecord,
            validUser: res.data?.UserValid.ValidUserYN,
        }



    }


    private reformatDate(dateStr: string): string {
        if (!dateStr.includes('-')) return dateStr;
        const [yyyy, mm, dd] = dateStr.split('-');
        return `${dd}/${mm}/${yyyy}`;
    }
}
