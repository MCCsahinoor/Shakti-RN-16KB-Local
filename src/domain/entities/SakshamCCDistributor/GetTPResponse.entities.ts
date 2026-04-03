export interface IGetTPDetails {
  ddl_id: number;
  ddl_name: string;
  ddl_address_1: string;
  ddl_address_2: string;
  ddl_city: string;
  ddl_state: string;
  ddl_pincode: string;
}

export class TPListItem {
  private readonly ddl_id: number;
  private readonly ddl_name: string;
  private readonly ddl_address_1: string;
  private readonly ddl_address_2: string;
  private readonly ddl_city: string;
  private readonly ddl_state: string;
  private readonly ddl_pincode: string;

  constructor(props: IGetTPDetails) {
    this.ddl_id = props.ddl_id;
    this.ddl_name = props.ddl_name;
    this.ddl_address_1 = props.ddl_address_1;
    this.ddl_address_2 = props.ddl_address_2;
    this.ddl_city = props.ddl_city;
    this.ddl_state = props.ddl_state;
    this.ddl_pincode = props.ddl_pincode;
  }

  public get DdlId(): number {
    return this.ddl_id;
  }

  public get DdlName(): string {
    return this.ddl_name;
  }

  public get DdlAddress1(): string {
    return this.ddl_address_1;
  }

  public get DdlAddress2(): string {
    return this.ddl_address_2;
  }

  public get DdlCity(): string {
    return this.ddl_city;
  }

  public get DdlState(): string {
    return this.ddl_state;
  }

  public get DdlPincode(): string {
    return this.ddl_pincode;
  }
}

export class GetTPResponse {
  private readonly tpList: TPListItem[];

  constructor(data: any[]) {
    this.tpList =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: IGetTPDetails) => new TPListItem(item)) || [];
  }

  public get TPList(): TPListItem[] {
    return this.tpList;
  }
}
