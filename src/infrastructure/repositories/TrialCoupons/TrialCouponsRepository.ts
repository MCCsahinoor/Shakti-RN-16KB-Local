import { PendingCNListData } from "../../../domain/entities/TrialCoupons/PendingCN/PendingCNListData";
import { CNListData } from "../../../domain/entities/TrialCoupons/TrialCouponsCN/CNListData";
import { ValidateTrialTokenData } from "../../../domain/entities/TrialCoupons/ValidateTrialToken/ValidateTrialTokenData";
import { I_User_Details_Store } from "../../../domain/repositories/IAuthRepository";
import { DeviceInfo } from "../../../domain/repositories/IdeviceInfoRepository";
import { I_CN_Details_Request, I_CN_List_Request, I_Pending_CN_List_Requrest, I_Trial_Token_Update_Painter_Request, I_Validate_Trial_Token_Request, ITrialCouponsRepository } from "../../../domain/repositories/ITrialCoupons";
import { ALL_ENDPOINTS } from "../../adopter/Endpoints/endpoint";
import { PrivateHTTP } from "../../adopter/http/PrivateHttp";
import LocalStorageHelper from "../../adopter/localStorage/LocalStorageHelper";
import { ITrialTokenUpdatePainter } from "./TrialTokenUpdatePainter.interface";

export class TrialCouponsRepository implements ITrialCouponsRepository {

    private readonly privateHttp: PrivateHTTP;
    private readonly deviceInfo: any;
    private readonly token: any;
    private readonly userDetails: any;

    constructor() {
        this.deviceInfo = LocalStorageHelper.get('deviceInfo', 'object') as DeviceInfo | null;
        this.token = LocalStorageHelper.get('UserToken', 'string') as string | "";
        this.userDetails = LocalStorageHelper.get<I_User_Details_Store>('UserDetails', 'object');
        this.privateHttp = new PrivateHTTP({ allowHeaders: true });
    }

    async CNList(cNListdata: I_CN_List_Request): Promise<any> {
        const res = await this.privateHttp.get<any>(
            ALL_ENDPOINTS.CNList,
            { params: cNListdata },
        );
        const cNList = res.data?.Ds?.[0]?.Value || [];
        return {
            data: cNList.map((item: any) => new CNListData(item)),
        };

    }

    async CNDetails(cNDetailsdata: I_CN_Details_Request): Promise<any> {
        const res = await this.privateHttp.get<any>(
            ALL_ENDPOINTS.CNDetails,
            { params: cNDetailsdata },
        );
        const cNDetails = res.data?.Ds?.[0]?.Value || [];
        return {
            data: cNDetails.map((item: any) => new CNListData(item)),
        };

    }

    async ValidateTrialToken(reqData: I_Validate_Trial_Token_Request): Promise<any> {
        const res = await this.privateHttp.get<any>(ALL_ENDPOINTS.ValidateTrialToken, { params: reqData });
        const Ds = res.data?.Ds;
        const isValidArray = Array.isArray(Ds) && Ds.length > 0;
        const mainData = isValidArray ? Ds[0]?.Value || [] : [];
        return {
            NoOfRecord: res.data?.NoOfRecord ?? 0,
            Msg: res.data?.Msg?.en ?? '',
            ValidUserYN: res.data?.UserValid?.ValidUserYN ?? '',
            data: mainData.map((item: any) => new ValidateTrialTokenData(item)),
        };

    }


    async TrialTokenUpdatePainter(reqData: I_Trial_Token_Update_Painter_Request): Promise<any> {
        const res = await this.privateHttp.get<ITrialTokenUpdatePainter>(ALL_ENDPOINTS.TrialTokenUpdatePainter, { params: reqData });
        const mainData = res.data;
        return {
            NoOfRecord: mainData?.NoOfRecord ?? 0,
            Msg: mainData?.Msg?.en ?? '',
            ValidUserYN: mainData?.UserValid.ValidUserYN ?? '',
            SfTokenType: mainData?.SfTokenType ?? '',
            UsedToken: mainData?.UsedToken ?? 0,
        }
    }

    async PendingCNList(pendingCNListData: I_Pending_CN_List_Requrest): Promise<any> {
        const res = await this.privateHttp.get<any>(
            ALL_ENDPOINTS.PendingCNList,
            { params: pendingCNListData },
        );
        const pendingCNList = res.data?.Ds?.[0]?.Value || [];
        const pendingCNList1 = res.data?.Ds?.[1]?.Value || [];

        return {
            data: pendingCNList.map((item: any) => new PendingCNListData(item)),
            dataTable1: pendingCNList1.map((item: any) => new PendingCNListData(item)),
        };

    }
}