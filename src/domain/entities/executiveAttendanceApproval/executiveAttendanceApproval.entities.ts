export interface IExecutiveAttendanceApprovalResponseTable {
    dlr_dealer_code: string;
    dlr_dealer_name: string;
    associate_user_id: string;
    associate_user: string;
    associate_type: string;
    attendance_yn: string;
    attendance_datetime: string;
}

export class ExecutiveAttendanceApprovalEntity {
    private readonly dlr_dealer_code: string;
    private readonly dlr_dealer_name: string;
    private readonly associate_user_id: string;
    private readonly associate_user: string;
    private readonly associate_type: string;
    private readonly attendance_yn: string;
    private readonly attendance_datetime: string;

    constructor(data: IExecutiveAttendanceApprovalResponseTable) {
        this.dlr_dealer_code = data.dlr_dealer_code;
        this.dlr_dealer_name = data.dlr_dealer_name;
        this.associate_user_id = data.associate_user_id;
        this.associate_user = data.associate_user;
        this.associate_type = data.associate_type;
        this.attendance_yn = data.attendance_yn;
        this.attendance_datetime = data.attendance_datetime;
    }

    public get DlrDealerCode(): string {
        return this.dlr_dealer_code;
    }

    public get DlrDealerName(): string {
        return this.dlr_dealer_name;
    }

    public get AssociateUserId(): string {
        return this.associate_user_id;
    }

    public get AssociateUser(): string {
        return this.associate_user;
    }

    public get AssociateType(): string {
        return this.associate_type;
    }

    public get AttendanceYn(): string {
        return this.attendance_yn;
    }

    public get AttendanceDateTime(): string {
        return this.attendance_datetime;
    }

    public get UniqueId(): string {
        return this.generateGuid();
    }

    private generateGuid(): string {
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
            const r = Math.random() * 16 | 0;
            const v = c === 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
    }
}
