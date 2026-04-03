import { EliteCircleApplicable } from "../../../domain/entities/EliteCircle/EliteCircle.entities";
import { EliteCircleDetails } from "../../../domain/entities/EliteCircle/EliteCircleDetails.entities";
import { IEliteCircleDetailsRequest, IEliteCircleDetailsResponseData, IEliteCircleRepository, IGetEliteCircleDlrParams } from "../../../domain/repositories/IEliteCircleRepository";
import { ALL_ENDPOINTS } from "../../adopter/Endpoints/endpoint";
import { PrivateHTTP } from "../../adopter/http/PrivateHttp";
import LocalStorageHelper from "../../adopter/localStorage/LocalStorageHelper";
import { IEliteCircleDetailsResponse } from "./Details.interface";
import { IGetEliteCircleDlrResponse } from "./EliteCircle.interface";

export class EliteCircleRepository implements IEliteCircleRepository {
    private readonly privateHttp: PrivateHTTP;
    private readonly privateHttpWithHeaders: PrivateHTTP;
    private readonly eliteCircleApplicableKey: string = 'EliteCircleApplicable';

    constructor() {
        this.privateHttp = new PrivateHTTP({ allowHeaders: false });
        this.privateHttpWithHeaders = new PrivateHTTP({ allowHeaders: true });
    }

    async GetEliteCircleDlr(params: IGetEliteCircleDlrParams): Promise<any> {
        const res = await this.privateHttp.get<IGetEliteCircleDlrResponse>(ALL_ENDPOINTS.GetEliteCircleDlr, { params: params });
        const mainData = res.data
        return {
            NoOfRecord: mainData?.NoOfRecord || 0,
            data: new EliteCircleApplicable(mainData?.Ds || []),
            Msg: mainData?.Msg.en || '',
            isValidUser: mainData?.UserValid.ValidUserYN || '',
        }
    }

    storeEliteCircleApplicable(applicable: boolean): boolean {
        try {
            LocalStorageHelper.set(this.eliteCircleApplicableKey, applicable);
            return true;
        } catch {
            return false;
        }
    }

    getEliteCircleApplicable(): boolean | null {
        const value = LocalStorageHelper.get<boolean>(this.eliteCircleApplicableKey, 'boolean') as boolean;
        return value === null ? null : value;
    }

    clearEliteCircleApplicable(): boolean {
        try {
            LocalStorageHelper.remove(this.eliteCircleApplicableKey);
            return true;
        } catch {
            return false;
        }
    }

    async EliteCircleDetails(params: IEliteCircleDetailsRequest): Promise<IEliteCircleDetailsResponseData> {
        const res = await this.privateHttpWithHeaders.get<IEliteCircleDetailsResponse>(ALL_ENDPOINTS.getEliteCircleDetails, { params: params });
        const mainData = res.data
        const tableData = (mainData && mainData?.NoOfRecord > 0) ? mainData?.Ds.find(item => item.Key === 'Table0')?.Value || null : null
        return {
            tableTitle: tableData?.Table?.[0]?.dlr_status || '',
            tableData: tableData?.Table1.map((item) => new EliteCircleDetails(item as any)) || [],
            disclaimer: tableData?.Table?.[0]?.dlr_name || '',
        };
    }
}
