import { ExecutiveAttendanceApprovalEntity } from "../entities/executiveAttendanceApproval/executiveAttendanceApproval.entities";

export interface IGetGCAExecutivePendingAttendanceListParams {
    dealer_code: string;
}

export interface IExecutiveAttendanceApprovalResponse {
    NoOfRecord: number;
    data: ExecutiveAttendanceApprovalEntity[];
    Msg: string;
    isValidUser: string;
}

export interface IExecutiveAttendanceApprovalResponse {
    NoOfRecord: number;
    data: ExecutiveAttendanceApprovalEntity[];
    Msg: string;
    isValidUser: string;
}

export interface IAttendanceApproveRejectRequest {
    dc_status: string;
    executive_id: string;
    dealer_code: string;
    dlr_type_id: string;
    dc_remarks: string;
    attendance_date: string;
}

export interface IAttendanceApproveRejectResponse {
    NoOfRecord: number;
    data: any;
    Msg: string;
    isValidUser: string;
}
export interface IExecutiveAttendanceApprovalRepository {
    GetGCAExecutivePendingAttendanceList(params: IGetGCAExecutivePendingAttendanceListParams): Promise<IExecutiveAttendanceApprovalResponse>;
    GetGCAExecutiveAttendanceApproveReject(params: IAttendanceApproveRejectRequest): Promise<IAttendanceApproveRejectResponse>;
}