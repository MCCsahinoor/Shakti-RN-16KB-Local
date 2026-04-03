export interface SubDealerKycDataProps {
  state_code: string;
  state_name: string;
}

export class SubDealerKycData {
  private readonly state_code: string;
  private readonly state_name: string;

  constructor(props: SubDealerKycDataProps) {
    this.state_code = props.state_code;
    this.state_name = props.state_name;
  }

  public get stateCode(): string {
    return this.state_code;
  }

  public get stateName(): string {
    return this.state_name;
  }
}
