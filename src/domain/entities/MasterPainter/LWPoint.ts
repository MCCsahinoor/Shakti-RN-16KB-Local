// import { LWPointDs } from "./LWPointData";
import {LWPointDs, LWPointDsProps} from './LWPointDs';

export interface LWPointProps {
  UserValid: string;
  NoOfRecord: number;
  Ds: LWPointDsProps[];
}

export class LWPoint {
  private readonly UserValid: string;
  private readonly NoOfRecord: number;
  private readonly Ds: LWPointDsProps[];

  constructor(props: LWPointProps) {
    this.UserValid = props.UserValid;
    this.NoOfRecord = props.NoOfRecord;
    this.Ds = props.Ds;
  }
  public get LWPointUserValid(): string {
    return this.UserValid;
  }

  public get LWPointNoOfRecord(): number {
    return this.NoOfRecord;
  }

  public get ListDs(): any[] {
    return this.Ds.map((item: LWPointDsProps) => {
      return new LWPointDs(item);
    });
  }
}
