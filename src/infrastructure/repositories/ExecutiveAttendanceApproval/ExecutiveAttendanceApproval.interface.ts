export interface IExecutiveAttendanceApproval {
    data: IExecutiveAttendanceApprovalResponseData;
    message: string;
    statusCode: number;
    NoOfRecords: number;
    ValidUserYN: string;
}

export interface IExecutiveAttendanceApprovalResponseData {
    Table: IExecutiveAttendanceApprovalResponseTable[];
}

export interface IExecutiveAttendanceApprovalResponseTable {
    dlr_dealer_code: string;
    dlr_dealer_name: string;
    associate_user_id: string;
    associate_user: string;
    associate_type: string;
    attendance_yn: string;
    attendance_datetime: string;
}