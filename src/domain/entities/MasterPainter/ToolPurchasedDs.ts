import {ToolPurchasedDataProps} from './ToolPurchasedData';

export interface ToolPurchasedDsProps {
  Key: string;
  Value: ToolPurchasedDataProps[];
}

export class ToolPurchasedDs {
  private readonly Key: string;
  private readonly Value: ToolPurchasedDataProps[];

  constructor(props: ToolPurchasedDsProps) {
    this.Key = props.Key;
    this.Value = props.Value;
  }

  public get KeyItem(): string {
    return this.Key;
  }
}
