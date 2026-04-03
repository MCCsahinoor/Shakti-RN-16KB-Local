import {DetailsDesc, Details} from './DescDetails';

export interface PriceList {
  UserValid: string[];
  NoOfRecord: number;
  Ds: DetailsDesc[];
}

export class ProductData {
  private readonly UserValid: string[];
  private readonly NoOfRecord: number;
  private readonly Ds: DetailsDesc[];

  constructor(props: PriceList) {
    console.log('this is props', props);
    this.UserValid = props.UserValid;
    this.NoOfRecord = props.NoOfRecord;
    this.Ds = props.Ds;
  }

  public get CategoryUserValid(): string[] {
    return this.UserValid;
  }

  public get CategoryNoOfRecord(): number {
    return this.NoOfRecord;
  }
  public get CategoryDs(): Details[] {
    return (this.Ds || []).map(item => new Details(item));
  }
}
