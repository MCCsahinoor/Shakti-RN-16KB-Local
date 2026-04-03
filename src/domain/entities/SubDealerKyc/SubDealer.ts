import {SubDealerKycDs, SubDealerKycDsProps} from './SubDealerDs';

export interface SubDealerKycProps {
  UserValid: string;
  NoOfRecord: number;
  Ds: SubDealerKycDsProps[];
}

export class SubDealerKyc {
  private readonly UserValid: string;
  private readonly NoOfRecord: number;
  private readonly Ds: SubDealerKycDsProps[];

  constructor(props: SubDealerKycProps) {
    this.UserValid = props.UserValid;
    this.NoOfRecord = props.NoOfRecord;
    this.Ds = props.Ds;
  }
  public get MasterPainterUserValid(): string {
    return this.UserValid;
  }

  public get MasterPainterNoOfRecord(): number {
    return this.NoOfRecord;
  }

  public get ListDs(): any[] {
    return this.Ds.map((item: SubDealerKycDsProps) => {
      return new SubDealerKycDs(item);
    });
  }
}
