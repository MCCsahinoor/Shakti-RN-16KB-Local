import { I_User_Details_Store } from "../../../../domain/repositories/IAuthRepository";
import { DeviceInfo } from "../../../../domain/repositories/IdeviceInfoRepository";
import { I_Dealer_Scratch_card_Update_Scratch_Request, I_Get_Dealer_Scratch_card_Get_Consumed_Request, IRewardProgrammingRepository } from "../../../../domain/repositories/IRewardProgrammingRepository";
import { ALL_ENDPOINTS } from "../../../adopter/Endpoints/endpoint";
import { PrivateHTTP } from "../../../adopter/http/PrivateHttp";
import LocalStorageHelper from "../../../adopter/localStorage/LocalStorageHelper";
import { CREATE_FORMDATA } from "../../../services/network/network";


export class ScratchAndWinRepository implements IRewardProgrammingRepository {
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

    async DealerScratchcardGetPending(): Promise<any> {
        const res = await this.privateHttp.get<any>(
            ALL_ENDPOINTS.DealerScratchcardGetPending,
        );
        const ds = res.data?.Ds || [];
        return { data: ds };
    }

    async DealerScratchcardUpdateScratch(Data: I_Dealer_Scratch_card_Update_Scratch_Request): Promise<any> {
        const formattedData = {
            ...Data,
        };

        const headers = {
            uuid: this.deviceInfo?.uuid || '',
            token: this.token,
            userid: this.userDetails?.UserId || '',
        };

        const res = await this.privateHttp.get<any>(
            ALL_ENDPOINTS.DealerScratchcardUpdateScratch,
            {
                params: formattedData,
                headers,
            }
        );
        return {
            message: res.data?.Msg?.en,
        }
    }

    async GetDealerScratchcardGetConsumed(Data: I_Get_Dealer_Scratch_card_Get_Consumed_Request): Promise<any> {
        const formattedData = {
            ...Data,
        };

        const headers = {
            uuid: this.deviceInfo?.uuid || '',
            token: this.token,
            userid: this.userDetails?.UserId || '',
        };

        const res = await this.privateHttp.get<any>(
            ALL_ENDPOINTS.GetDealerScratchcardGetConsumed,
            {
                params: formattedData,
                headers,
            }
        );
        const ds = res.data?.Ds || [];
        const table0 = ds.find((item: any) => item.Key === 'Table0')?.Value || [];
        return { data: table0 };
    }



}
