export interface IVirtualOrgItem {
  vo_org_code: string;
  org_name: string | null;
  isChecked?: boolean;
}

export interface VirtualOrgListResponse {
  UserValid: {ValidUserYN: string};
  NoOfRecord: number;
  Ds: Array<{Value: Array<IVirtualOrgItem>}>;
}

export interface VirtualOrgListResult {
  result: IVirtualOrgItem[];
  isValid: boolean;
}

export class VirtualOrgList implements IVirtualOrgItem {
  vo_org_code: string = '';
  org_name: string | null = null;

  constructor(data: Partial<IVirtualOrgItem>) {
    Object.assign(this, {
      ...data,
    });
  }

  static processResponse(
    response: VirtualOrgListResponse,
  ): VirtualOrgListResult {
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
