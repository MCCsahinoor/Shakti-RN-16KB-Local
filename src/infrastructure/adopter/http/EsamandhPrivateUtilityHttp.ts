import { ApiClient } from "../../services/network/network";
import { ALL_BASE_URL, eSambandhKey } from "../BaseUrl/BaseUrl"; 

export class EsamandhPrivateUtilityHttp extends ApiClient {

    constructor() {
        super({
            baseURL: ALL_BASE_URL.esamandhBaseUrlUtilityOrder,
            headers: {
                'AuthKey': eSambandhKey,
                'accept': `'Content-Type': 'application/json'`
            },
        })
    }
}