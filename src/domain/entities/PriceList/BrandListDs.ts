import {BrandListDataProps} from './BrandListData';

export interface BrandListDsProps {
  Key: string;
  value: BrandListDataProps[];
}

export class PBrandListDs {
  private readonly Key: string;
  private readonly Value: BrandListDataProps[];

  constructor(props: BrandListDsProps) {
    this.Key = props.Key;
    this.Value = props.value;
  }

  public get KeyItem(): string {
    return this.Key;
  }
}
