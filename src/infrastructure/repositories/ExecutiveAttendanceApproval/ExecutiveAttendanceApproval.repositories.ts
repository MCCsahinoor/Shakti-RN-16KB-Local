import { ExecutiveAttendanceApprovalEntity } from "../../../domain/entities/executiveAttendanceApproval/executiveAttendanceApproval.entities";
import { IAttendanceApproveRejectRequest, IAttendanceApproveRejectResponse, IExecutiveAttendanceApprovalRepository, IExecutiveAttendanceApprovalResponse, IGetGCAExecutivePendingAttendanceListParams } from "../../../domain/repositories/IExecutiveAttendanceApprovalRepository";
import { ALL_ENDPOINTS } from "../../adopter/Endpoints/endpoint";
import { PrivateHTTP } from "../../adopter/http/PrivateHttp";
import { PublicHTTP } from "../../adopter/http/PublicHttp";
import { IExecutiveAttendanceApproval, IExecutiveAttendanceApprovalResponseTable } from "./ExecutiveAttendanceApproval.interface";

export class ExecutiveAttendanceApprovalRepository implements IExecutiveAttendanceApprovalRepository {
    private readonly privateHttp: PrivateHTTP;

    constructor() {
        this.privateHttp = new PrivateHTTP({ allowHeaders: true });
    }

    async GetGCAExecutivePendingAttendanceList(data: IGetGCAExecutivePendingAttendanceListParams): Promise<IExecutiveAttendanceApprovalResponse> {
        const res = await this.privateHttp.post<IExecutiveAttendanceApproval>(ALL_ENDPOINTS.GetGCAExecutivePendingAttendanceList, {}, { params: data });
        const mainData = res.data
        return {
            NoOfRecord: mainData?.NoOfRecords || 0,
            data: (mainData?.data?.Table && mainData?.data?.Table?.length > 0) ? mainData?.data?.Table?.map((item: IExecutiveAttendanceApprovalResponseTable) => new ExecutiveAttendanceApprovalEntity(item)) : [],
            Msg: mainData?.message || '',
            isValidUser: mainData?.ValidUserYN || '',
        };
    }

    async GetGCAExecutiveAttendanceApproveReject(data: IAttendanceApproveRejectRequest): Promise<IAttendanceApproveRejectResponse> {
        const res = await this.privateHttp.post<any>(ALL_ENDPOINTS.GetGCAExecutiveAttendanceApproveReject, null, { params: data });
        const mainData = res.data
        return {
            NoOfRecord: mainData?.NoOfRecords || 0,
            data: [],
            Msg: mainData?.message || '',
            isValidUser: mainData?.ValidUserYN || '',
        };
    }
}