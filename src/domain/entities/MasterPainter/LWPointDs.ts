import {LWPointDataProps} from './LWPointData';

export interface LWPointDsProps {
  Key: string;
  Value: LWPointDataProps[];
}

export class LWPointDs {
  private readonly Key: string;
  private readonly Value: LWPointDataProps[];

  constructor(props: LWPointDsProps) {
    this.Key = props.Key;
    this.Value = props.Value;
  }

  public get KeyItem(): string {
    return this.Key;
  }
}
