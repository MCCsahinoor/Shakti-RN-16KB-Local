interface IYearMonthData {
  MAX_DT: string;
  MIN_DT: string;
}

interface IYearMonthResponse {
  Key: string;
  Value: IYearMonthData[];
}

export class YearMonthResponse {
  private readonly yearMonthData: IYearMonthData[];

  constructor(data: IYearMonthResponse[]) {
    this.yearMonthData = data.find(item => item.Key === 'Table0')?.Value || [];
  }

  public get minDate(): Date {
    const minDateStr = this.yearMonthData[0]?.MIN_DT;
    if (!minDateStr) {
      return new Date(2001, 0); // Default minimum date
    }
    const [year, month, day] = minDateStr.split('-').map(Number);
    return new Date(year, month - 1, day); // month is 0-based in JavaScript Date
  }

  public get maxDate(): Date {
    const maxDateStr = this.yearMonthData[0]?.MAX_DT;
    if (!maxDateStr) {
      return new Date(2030, 11); // Default maximum date
    }
    const [year, month, day] = maxDateStr.split('-').map(Number);
    return new Date(year, month - 1, day); // month is 0-based in JavaScript Date
  }
}
