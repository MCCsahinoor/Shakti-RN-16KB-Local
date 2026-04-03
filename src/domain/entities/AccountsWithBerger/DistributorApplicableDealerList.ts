export interface IDistributorApplicableDealerItem {
  depot_code: string;
  dealer_code: string;
  dealer_name: string;
  seq: number;
}

export interface DistributorApplicableDealerListResponse {
  UserValid: {ValidUserYN: string};
  NoOfRecord: number;
  Ds: Array<{Value: Array<IDistributorApplicableDealerItem>}>;
}

export interface DistributorApplicableDealerListResult {
  result: IDistributorApplicableDealerItem[];
  isValid: boolean;
}

export class DistributorApplicableDealerList
  implements IDistributorApplicableDealerItem
{
  depot_code: string = '';
  dealer_code: string = '';
  dealer_name: string = '';
  seq: number = 0;

  constructor(data: Partial<IDistributorApplicableDealerItem>) {
    Object.assign(this, {
      ...data,
    });
  }

  static processResponse(
    response: DistributorApplicableDealerListResponse,
  ): DistributorApplicableDealerListResult {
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
