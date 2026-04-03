import { I_User_Details_Store } from "../../../domain/repositories/IAuthRepository";
import { DeviceInfo } from "../../../domain/repositories/IdeviceInfoRepository";
import { ApiClient } from "../../services/network/network";
import { ALL_BASE_URL } from "../BaseUrl/BaseUrl";
import LocalStorageHelper from "../localStorage/LocalStorageHelper";

export class PrivateHTTP extends ApiClient { 
    constructor(props: { allowHeaders: boolean } = { allowHeaders: false }) {
        const deviceInfo = LocalStorageHelper.get('deviceInfo', 'object') as DeviceInfo | null;
        const token = LocalStorageHelper.get('UserToken', 'string') as string | "";
        const userDetails = LocalStorageHelper.get<I_User_Details_Store>('UserDetails', 'object'); 
        super({
            baseURL: ALL_BASE_URL.baseUrlShakti,
            headers: props.allowHeaders ? {
                'UUID': deviceInfo?.uuid || '',
                'Token': token || '',
                'UserId': userDetails?.userId || userDetails?.UserId || ''
            } : {},
            params: {
                'UUID': deviceInfo?.uuid || '',
                'Token': token || '',
                'UserId': userDetails?.userId || ''
            }
        })
    }
}