export interface IChequeListItem {
  mmc_cheque_no: string;
}

export interface IChequeListResponse {
  cheques: IChequeListItem[];
}

export class ChequeListResponse {
  private readonly cheques: IChequeListItem[];

  constructor(data: any[]) {
    this.cheques =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: any) => ({
          mmc_cheque_no: item.mmc_cheque_no,
        })) || [];
  }

  public get Cheques(): IChequeListItem[] {
    return this.cheques;
  }
}
