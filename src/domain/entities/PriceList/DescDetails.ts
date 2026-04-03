import {ProductDetails, ProductDetailsProps} from './ProductDetails';

export interface DetailsDesc {
  Key: string;
  Value: ProductDetailsProps[];
  //   listTrxProdModel: number
}

export class Details {
  private readonly Key: string;
  private readonly Value: ProductDetailsProps[];

  constructor(props: DetailsDesc) {
    this.Key = props.Key;
    this.Value = props.Value;
  }
  public get KeyItem(): string {
    return this.Key;
  }
  public get ValueItem(): ProductDetails[] {
    return (this.Value || []).map(item => new ProductDetails(item));
  }
}
