export interface IDistributorCN85Details {
  single_achived_volume: number;
  dual_achived_volume: number;
  [key: string]: any;
}

export interface CN85Response {
  UserValid: {ValidUserYN: string};
  NoOfRecord: number;
  Ds: Array<{Value: Array<IDistributorCN85Details>}>;
}

export interface CN85Result {
  result: IDistributorCN85Details[];
  isValid: boolean;
}

export class DistributorCN85Details implements IDistributorCN85Details {
  single_achived_volume: number = 0.0;
  dual_achived_volume: number = 0.0;
  [key: string]: any;

  constructor(data: Partial<IDistributorCN85Details>) {
    Object.assign(this, {
      ...data,
      single_achived_volume: data.single_achived_volume ?? 0.0,
      dual_achived_volume: data.dual_achived_volume ?? 0.0,
    });
  }

  static processResponse(response: CN85Response): CN85Result {
    if (
      !response?.UserValid?.ValidUserYN ||
      response.UserValid.ValidUserYN !== 'Y' ||
      response.NoOfRecord <= 0
    ) {
      return {result: [], isValid: false};
    }

    const result = (response.Ds[0]?.Value || []).map(
      item => new DistributorCN85Details(item),
    );
    return {result, isValid: true};
  }
}
