import {PriceShadeDetails, PriceShadeDetailsProps} from './PriceShadeDetails';

export interface PriceShadeList {
  UserValid: string[];
  NoOfRecord: number;
  Ds: PriceShadeDetailsProps[];
}

export class PriceShade {
  private readonly UserValid: string[];
  private readonly NoOfRecord: number;
  private readonly Ds: PriceShadeDetailsProps[];

  constructor(props: PriceShadeList) {
    this.UserValid = props.UserValid;
    this.NoOfRecord = props.NoOfRecord;
    this.Ds = props.Ds;
    console.log('this is shade props', props);
  }

  public get ShadeUserValid(): string[] {
    return this.UserValid;
  }

  public get ShadeNoOfRecord(): number {
    return this.NoOfRecord;
  }
  public get ShadeDs(): any[] {
    return this.Ds.map((item: PriceShadeDetailsProps) => {
      return new PriceShadeDetails(item);
    });
  }
}
