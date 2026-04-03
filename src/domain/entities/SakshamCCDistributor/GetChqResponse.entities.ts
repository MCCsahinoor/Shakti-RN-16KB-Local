export interface IGetChqDetails {
  mmc_cheque_no: string;
}

export class ChqListItem {
  private readonly mmc_cheque_no: string;

  constructor(props: IGetChqDetails) {
    this.mmc_cheque_no = props.mmc_cheque_no;
  }

  public get MmcChequeNo(): string {
    return this.mmc_cheque_no;
  }
}

export class GetChqResponse {
  private readonly chqList: ChqListItem[];

  constructor(data: any[]) {
    this.chqList =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: IGetChqDetails) => new ChqListItem(item)) || [];
  }

  public get ChqList(): ChqListItem[] {
    return this.chqList;
  }
}
