import { ApiClient } from "../../services/network/network";
import { ALL_BASE_URL, eSambandhKey } from "../BaseUrl/BaseUrl";

export class EsamandhPrivateHttp extends ApiClient {

    constructor() {
        super({
            baseURL: ALL_BASE_URL.esamandhBaseUrl,
            headers: {
                'AuthKey': eSambandhKey,
                'accept': `'Content-Type': 'application/json'`
            },
        })
    }
}