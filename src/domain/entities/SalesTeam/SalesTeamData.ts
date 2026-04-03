export interface SalesTeamDataProps {
    dst_id: string,
    dst_staff_name: string,
    dst_mobile: string,
    dst_dob: string,
     dst_bank_name: string,
   dst_branch_name: string,
    dst_ifsc_code: string,
      dst_acc_no: string,
   dst_acc_type: string,
    dst_acc_img_path: string,
  
}
export class SalesTeamData {
    private readonly dst_id: string ;
    private readonly dst_staff_name: string;
    private readonly dst_mobile: string;
    private readonly dst_dob : string;
     private readonly  dst_bank_name: string ;
    private readonly dst_branch_name: string;
    private readonly dst_ifsc_code: string;
    private readonly dst_acc_no : string;
      private readonly  dst_acc_type: string ;
    private readonly dst_acc_img_path: string;

  

    constructor(props: SalesTeamDataProps ) {
        this.dst_id = props.dst_id;
        this.dst_staff_name = props.dst_staff_name;
        this.dst_mobile = props.dst_mobile;
        this.dst_dob = props.dst_dob;
              this.dst_bank_name = props.dst_bank_name;
        this.dst_branch_name = props.dst_branch_name;
        this.dst_ifsc_code = props.dst_ifsc_code;
        this.dst_acc_no = props.dst_acc_no;
          this.dst_acc_type = props.dst_acc_type;
        this.dst_acc_img_path = props.dst_acc_img_path;
    
    }

    public get SalesTeamId(): string {
        return this.dst_id ;
    }

    public get SalesTeamStaffName(): string {
        return this.dst_staff_name;
    }
    public get SalesTeamMobile(): string {
        return this.dst_mobile;
    }

    public get SalesTeamDob(): string {
        return this.dst_dob  ;
    }
       public get SalesTeamBankName(): string {
        return this.dst_bank_name ;
    }

    public get  SalesTeamBranchName(): string {
        return this.dst_branch_name;
    }
    public get SalesTeamIfscCode(): string {
        return this.dst_ifsc_code;
    }

    public get SalesTeamAccNo(): string {
        return this.dst_acc_no  ;
    }
      public get SalesTeamAccType(): string {
        return this.dst_acc_type;
    }
    public get SalesTeamAccImgPath(): string {
        return this.dst_acc_img_path;
    }

 


}