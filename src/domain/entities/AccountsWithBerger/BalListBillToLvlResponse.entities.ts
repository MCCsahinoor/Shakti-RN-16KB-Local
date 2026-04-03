import {AccountsEntity} from './BalListBillToLvlAcEntity';
import {SummaryEntity} from './BalListBillToLvlSummaryEntity';

export class BalListBillToLvlResponse {
  private readonly accounts: AccountsEntity[];
  private readonly summary: SummaryEntity;

  constructor(ds: any[]) {
    this.accounts =
      ds
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: any) => new AccountsEntity(item)) || [];
    this.summary = new SummaryEntity(
      ds.find(item => item.Key === 'Table1')?.Value[0] || {
        submitable_yn: 'N',
        ason: '',
        yr: '',
        mnth: '',
      },
    );
  }

  public get Accounts(): AccountsEntity[] {
    return this.accounts;
  }

  public get Summary(): SummaryEntity {
    return this.summary;
  }
}
