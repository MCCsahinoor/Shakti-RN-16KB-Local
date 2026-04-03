import {MasterPainterDataProps} from './MasterPainterData';

export interface MasterPainterDsProps {
  Key: string;
  Value: MasterPainterDataProps[];
}

export class MasterPainterDs {
  private readonly Key: string;
  private readonly Value: MasterPainterDataProps[];

  constructor(props: MasterPainterDsProps) {
    this.Key = props.Key;
    this.Value = props.Value;
  }

  public get KeyItem(): string {
    return this.Key;
  }
}
