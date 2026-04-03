export interface IBalVr1SummaryData {
  submitable_yn: string;
  ason: string;
  yr: string;
  mnth: string;
}

export class BalVr1SummaryData implements IBalVr1SummaryData {
  submitable_yn: string = '';
  ason: string = '';
  yr: string = '';
  mnth: string = '';

  constructor(data: Partial<IBalVr1SummaryData>) {
    Object.assign(this, data);
  }

  public get isSubmitable(): boolean {
    return this.submitable_yn === 'Y';
  }

  public get asOnDate(): string {
    return this.ason;
  }

  public get year(): string {
    return this.yr;
  }

  public get month(): string {
    return this.mnth;
  }

  public get formattedDate(): string {
    return `${this.mnth}/${this.yr}`;
  }
}
