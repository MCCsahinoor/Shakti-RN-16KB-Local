import { IValueTokenEncashmentRepository, IValueTokenEncashmentReq, IValueTokenEncashmentRes } from "../../../domain/repositories/ValueToken/IValueTokenEncashmentRepository";
import { ALL_ENDPOINTS } from "../../adopter/Endpoints/endpoint";
import { PrivateHTTP } from "../../adopter/http/PrivateHttp";
import { IValueTokenEncashment } from "./interface/ValueTokenEncashment.interface";

export class ValueTokenEncashmentRepository implements IValueTokenEncashmentRepository {
    private readonly privateHttp: PrivateHTTP;

    constructor() {
        this.privateHttp = new PrivateHTTP();
    }

    async ValueTokenScan(reqData: IValueTokenEncashmentReq): Promise<IValueTokenEncashmentRes> {
        const res = await this.privateHttp.get<IValueTokenEncashment>(ALL_ENDPOINTS.ValueTokenScan, { params: reqData });
        const mainData = res.data;
        return {
            NoOfRecord: mainData?.NoOfRecord ?? 0,
            Msg: mainData?.Msg?.en ?? '',
            ValidUserYN: mainData?.UserValid.ValidUserYN ?? '',
            SfTokenType: mainData?.SfTokenType ?? '',
            UsedToken: mainData?.UsedToken ?? 0,
            ExtraString: mainData?.Extra_string ?? '',
        }
    }
}