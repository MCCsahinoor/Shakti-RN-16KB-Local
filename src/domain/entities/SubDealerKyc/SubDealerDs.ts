import {SubDealerKycDataProps} from './SubDealerData';

export interface SubDealerKycDsProps {
  Key: string;
  Value: SubDealerKycDataProps[];
}

export class SubDealerKycDs {
  private readonly Key: string;
  private readonly Value: SubDealerKycDataProps[];

  constructor(props: SubDealerKycDsProps) {
    this.Key = props.Key;
    this.Value = props.Value;
  }

  public get KeyItem(): string {
    return this.Key;
  }
}
