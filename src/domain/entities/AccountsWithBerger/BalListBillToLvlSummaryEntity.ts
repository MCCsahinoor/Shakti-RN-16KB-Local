export class SummaryEntity {
  submitable_yn: string;
  ason: string;
  yr: string;
  mnth: string;

  constructor(data: any) {
    this.submitable_yn = data.submitable_yn;
    this.ason = data.ason;
    this.yr = data.yr;
    this.mnth = data.mnth;
  }
}
