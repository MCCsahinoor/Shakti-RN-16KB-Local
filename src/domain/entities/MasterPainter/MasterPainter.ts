// import { MasterPainterDsProps } from "./MasterPainterDs";

import {MasterPainterDs, MasterPainterDsProps} from './MasterPainterDs';

export interface MasterPainterProps {
  UserValid: string;
  NoOfRecord: number;
  Ds: MasterPainterDsProps[];
}

export class MasterPainter {
  private readonly UserValid: string;
  private readonly NoOfRecord: number;
  private readonly Ds: MasterPainterDsProps[];

  constructor(props: MasterPainterProps) {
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
    return this.Ds.map((item: MasterPainterDsProps) => {
      return new MasterPainterDs(item);
    });
  }
}
