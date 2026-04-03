export interface IFinYearList {
  fin_year: string;
  dis_fin_year: string;
  fin_current: string;
  fin_no_weeks: string;
}

export interface FinYearListResponse {
  UserValid: {ValidUserYN: string};
  NoOfRecord: number;
  Ds: Array<{Value: Array<IFinYearList>}>;
}

export interface FinYearListResult {
  result: IFinYearList[];
  isValid: boolean;
}

export class FinYearList implements IFinYearList {
  fin_year: string = '';
  dis_fin_year: string = '';
  fin_current: string = '';
  fin_no_weeks: string = '';

  constructor(data: Partial<IFinYearList>) {
    Object.assign(this, {
      ...data,
    });
  }
  static processResponse(response: FinYearListResponse): FinYearListResult {
    if (
      !response?.UserValid?.ValidUserYN ||
      response.UserValid.ValidUserYN !== 'Y' ||
      response.NoOfRecord <= 0
    ) {
      return {result: [], isValid: false};
    }
    return {
      result: response.Ds[0].Value,
      isValid: response.UserValid.ValidUserYN === 'Y',
    };
  }
}
