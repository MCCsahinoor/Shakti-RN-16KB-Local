import {KycFormDataProps} from './KycFormData';

export interface KycFormDsProps {
  Key: string;
  Value: KycFormDataProps[];
}

export class KycFormDs {
  private readonly Key: string;
  private readonly Value: KycFormDataProps[];

  constructor(props: KycFormDsProps) {
    this.Key = props.Key;
    this.Value = props.Value;
  }

  public get KeyItem(): string {
    return this.Key;
  }
}
