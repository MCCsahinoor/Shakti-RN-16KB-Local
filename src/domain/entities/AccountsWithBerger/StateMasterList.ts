export interface IStateItem {
  state_code: string;
  state_name: string;
}

export interface StateMasterListResponse {
  UserValid: {ValidUserYN: string};
  NoOfRecord: number;
  Ds: Array<{Key: string; Value: Array<IStateItem>}>;
}

export interface StateMasterListResult {
  result: IStateItem[];
  isValid: boolean;
}

export class StateMasterList implements IStateItem {
  state_code: string = '';
  state_name: string = '';

  constructor(data: Partial<IStateItem>) {
    Object.assign(this, {
      ...data,
    });
  }

  static processResponse(
    response: StateMasterListResponse,
  ): StateMasterListResult {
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
