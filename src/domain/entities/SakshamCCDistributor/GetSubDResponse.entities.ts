export interface IGetSubDDetails {
  sddl_id: string;
  sddl_account_name: string;
  sddl_address: string;
  sddl_state: string | null;
  sddl_pin: string;
  sddl_city: string;
}

export class SubDListItem {
  private readonly sddl_id: string;
  private readonly sddl_account_name: string;
  private readonly sddl_address: string;
  private readonly sddl_state: string | null;
  private readonly sddl_pin: string;
  private readonly sddl_city: string;

  constructor(props: IGetSubDDetails) {
    this.sddl_id = props.sddl_id;
    this.sddl_account_name = props.sddl_account_name;
    this.sddl_address = props.sddl_address;
    this.sddl_state = props.sddl_state;
    this.sddl_pin = props.sddl_pin;
    this.sddl_city = props.sddl_city;
  }

  public get SddlId(): string {
    return this.sddl_id;
  }

  public get SddlAccountName(): string {
    return this.sddl_account_name;
  }

  public get SddlAddress(): string {
    return this.sddl_address;
  }

  public get SddlState(): string | null {
    return this.sddl_state;
  }

  public get SddlPin(): string {
    return this.sddl_pin;
  }

  public get SddlCity(): string {
    return this.sddl_city;
  }
}

export class GetSubDResponse {
  private readonly subDList: SubDListItem[];

  constructor(data: any[]) {
    this.subDList =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: IGetSubDDetails) => new SubDListItem(item)) || [];
  }

  public get SubDList(): SubDListItem[] {
    return this.subDList;
  }
}
