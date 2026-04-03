export interface I_MultiUserListValue {
    userDepotCodeEntity: string | null;
    userIDEntity: string | null;
    userPWDEntity: string | null;
    userFirstNameEntity: string | null;
    userLastNameEntity: string | null;
    userGroupCodeEntity: string | null;
    userEmailEntity: string | null;
    userMobileEntity: string | null;
    userDepartmentEntity: string | null;
    userRealDepartmentEntity: string | null;
    userStatusEntity: string | null;
    currentFinancialYearEntity: string | null;
    currentFinancialYearRangeEntity: string | null;
    req_dlr_code: string | null;
    req_mobile_no: string | null;
    req_name: string | null;
    req_email: string | null;
    req_full_limited_access: string | null;
    createduser: string | null;
    UserApplicableMenu: string | null;
    UserList: string | null;
    flag: string | null;
}

export class MultiUserListEntities {
    private readonly userDepotCodeEntity: string | null;
    private readonly userIDEntity: string | null;
    private readonly userPWDEntity: string | null;
    private readonly userFirstNameEntity: string | null;
    private readonly userLastNameEntity: string | null;
    private readonly userGroupCodeEntity: string | null;
    private readonly userEmailEntity: string | null;
    private readonly userMobileEntity: string | null;
    private readonly userDepartmentEntity: string | null;
    private readonly userRealDepartmentEntity: string | null;
    private readonly userStatusEntity: string | null;
    private readonly currentFinancialYearEntity: string | null;
    private readonly currentFinancialYearRangeEntity: string | null;
    private readonly req_dlr_code: string | null;
    private readonly req_mobile_no: string | null;
    private readonly req_name: string | null;
    private readonly req_email: string | null;
    private readonly req_full_limited_access: string | null;
    private readonly createduser: string | null;
    private readonly UserApplicableMenu: string | null;
    private readonly UserList: string | null;
    private readonly flag: string | null;

    constructor(props: I_MultiUserListValue) {
        this.userDepotCodeEntity = props.userDepotCodeEntity;
        this.userIDEntity = props.userIDEntity;
        this.userPWDEntity = props.userPWDEntity;
        this.userFirstNameEntity = props.userFirstNameEntity;
        this.userLastNameEntity = props.userLastNameEntity;
        this.userGroupCodeEntity = props.userGroupCodeEntity;
        this.userEmailEntity = props.userEmailEntity;
        this.userMobileEntity = props.userMobileEntity;
        this.userDepartmentEntity = props.userDepartmentEntity;
        this.userRealDepartmentEntity = props.userRealDepartmentEntity;
        this.userStatusEntity = props.userStatusEntity;
        this.currentFinancialYearEntity = props.currentFinancialYearEntity;
        this.currentFinancialYearRangeEntity = props.currentFinancialYearRangeEntity;
        this.req_dlr_code = props.req_dlr_code;
        this.req_mobile_no = props.req_mobile_no;
        this.req_name = props.req_name;
        this.req_email = props.req_email;
        this.req_full_limited_access = props.req_full_limited_access;
        this.createduser = props.createduser;
        this.UserApplicableMenu = props.UserApplicableMenu;
        this.UserList = props.UserList;
        this.flag = props.flag;
    }

    public get UserDepotCodeEntity(): string | null {
        return this.userDepotCodeEntity;
    }

    public get UserIDEntity(): string | null {
        return this.userIDEntity;
    }

    public get UserPWDEntity(): string | null {
        return this.userPWDEntity;
    }

    public get UserFirstNameEntity(): string | null {
        return this.userFirstNameEntity;
    }

    public get UserLastNameEntity(): string | null {
        return this.userLastNameEntity;
    }

    public get UserGroupCodeEntity(): string | null {
        return this.userGroupCodeEntity;
    }

    public get UserEmailEntity(): string | null {
        return this.userEmailEntity;
    }

    public get UserMobileEntity(): string | null {
        return this.userMobileEntity;
    }

    public get UserDepartmentEntity(): string | null {
        return this.userDepartmentEntity;
    }

    public get UserRealDepartmentEntity(): string | null {
        return this.userRealDepartmentEntity;
    }

    public get UserStatusEntity(): string | null {
        return this.userStatusEntity;
    }

    public get CurrentFinancialYearEntity(): string | null {
        return this.currentFinancialYearEntity;
    }

    public get CurrentFinancialYearRangeEntity(): string | null {
        return this.currentFinancialYearRangeEntity;
    }

    public get ReqDlrCode(): string | null {
        return this.req_dlr_code;
    }

    public get ReqMobileNo(): string | null {
        return this.req_mobile_no;
    }

    public get ReqName(): string | null {
        return this.req_name;
    }

    public get ReqEmail(): string | null {
        return this.req_email;
    }

    public get ReqFullLimitedAccess(): string | null {
        return this.req_full_limited_access;
    }

    public get CreatedUser(): string | null {
        return this.createduser;
    }

    public get UserApplicableMenuData(): string | null {
        return this.UserApplicableMenu;
    }

    public get UserListData(): string | null {
        return this.UserList;
    }

    public get Flag(): string | null {
        return this.flag;
    }


}


