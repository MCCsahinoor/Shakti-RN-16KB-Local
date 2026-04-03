import {KycFormDs, KycFormDsProps} from './KycFormDs';

export interface KycFormProps {
  UserValid: string;
  NoOfRecord: number;
  Ds: KycFormDsProps[];
}

export class KycForm {
  private readonly UserValid: string;
  private readonly NoOfRecord: number;
  private readonly Ds: KycFormDsProps[];

  constructor(props: KycFormProps) {
    this.UserValid = props.UserValid;
    this.NoOfRecord = props.NoOfRecord;
    this.Ds = props.Ds;
  }
  public get KycFormUserValid(): string {
    return this.UserValid;
  }

  public get KycFormNoOfRecord(): number {
    return this.NoOfRecord;
  }

  public get ListDs(): any[] {
    return this.Ds.map((item: KycFormDsProps) => {
      return new KycFormDs(item);
    });
  }
}
