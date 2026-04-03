// import {BrandListProps} from './BrandListDs';

import {BrandListDsProps} from './BrandListDs';

export interface BrandListProps {
  UserValid: string[];
  NoOfRecord: number;
  Ds: BrandListDsProps[];
}

export class BrandList {
  private readonly UserValid: string[];
  private readonly NoOfRecord: number;
  private readonly Ds: BrandListDsProps[];

  constructor(props: BrandList) {
    this.UserValid = props.UserValid;
    this.NoOfRecord = props.NoOfRecord;
    this.Ds = props.Ds;
  }
  public get PriceCategoryUserValid(): string[] {
    return this.UserValid;
  }

  public get PriceCategoryNoOfRecord(): number {
    return this.NoOfRecord;
  }

  // public get PriceCategoryDs(): any[] {
  //     return this.Ds.map((item: PriceCategoryDataProps) => {
  //         return new PriceCategoryData(item);
  //     });
  // }
}
