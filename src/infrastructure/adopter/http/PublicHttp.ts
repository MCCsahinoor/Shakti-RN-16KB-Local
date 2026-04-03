import { ApiClient } from "../../services/network/network";
import { ALL_BASE_URL } from "../BaseUrl/BaseUrl";
import LocalStorageHelper from "../localStorage/LocalStorageHelper";

interface DeviceInfo {
    uuid: string; 
}

export class PublicHTTP extends ApiClient {
    constructor() {
        const deviceInfo = LocalStorageHelper.get('deviceInfo', 'object') as DeviceInfo | null; 
        super({
            baseURL: ALL_BASE_URL.baseUrlShakti, 
            params: {
                'UUID': deviceInfo?.uuid || ''
            }
        })
    }
}
