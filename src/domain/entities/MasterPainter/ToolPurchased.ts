import {ToolPurchasedDs, ToolPurchasedDsProps} from './ToolPurchasedDs';

export interface ToolPurchasedProps {
  UserValid: string;
  NoOfRecord: number;
  Ds: ToolPurchasedDsProps[];
}

export class ToolPurchased {
  private readonly UserValid: string;
  private readonly NoOfRecord: number;
  private readonly Ds: ToolPurchasedDsProps[];

  constructor(props: ToolPurchasedProps) {
    this.UserValid = props.UserValid;
    this.NoOfRecord = props.NoOfRecord;
    this.Ds = props.Ds;
  }
  public get ToolPurchasedUserValid(): string {
    return this.UserValid;
  }

  public get ToolPurchasedNoOfRecord(): number {
    return this.NoOfRecord;
  }

  public get ListDs(): any[] {
    return this.Ds.map((item: ToolPurchasedDsProps) => {
      return new ToolPurchasedDs(item);
    });
  }
}
