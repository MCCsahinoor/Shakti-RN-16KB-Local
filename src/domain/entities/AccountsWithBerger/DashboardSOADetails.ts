export interface ISOATransaction {
  trx_date: string;
  trx_number: string;
  trx_type: string;
  Amount: string;
  id: number;
  trx_id: number;
  debit: number;
  credit: number;
  reference: string;
  scheme_cn_desc: string;
}

export interface ISOAPagination {
  page_no_desc: string;
  remaining_page: number;
}

export interface DashboardSOADetailsResponse {
  UserValid: {ValidUserYN: string};
  NoOfRecord: number;
  Ds: Array<{
    Key: string;
    Value: Array<ISOATransaction | ISOAPagination | any>;
  }>;
}

export interface DashboardSOADetailsResult {
  openingBalance: ISOATransaction[];
  transactions: ISOATransaction[];
  closingBalance: ISOATransaction[];
  pagination: ISOAPagination[];
  isValid: boolean;
}

export class DashboardSOADetails implements ISOATransaction {
  trx_date: string = '';
  trx_number: string = '';
  trx_type: string = '';
  Amount: string = '';
  id: number = 0;
  trx_id: number = 0;
  debit: number = 0;
  credit: number = 0;
  reference: string = '';
  scheme_cn_desc: string = '';

  constructor(data: Partial<ISOATransaction>) {
    Object.assign(this, {
      ...data,
    });
  }

  static processResponse(
    response: DashboardSOADetailsResponse,
  ): DashboardSOADetailsResult {
    if (
      !response?.UserValid?.ValidUserYN ||
      response.UserValid.ValidUserYN !== 'Y' ||
      response.NoOfRecord <= 0
    ) {
      return {
        openingBalance: [],
        transactions: [],
        closingBalance: [],
        pagination: [],
        isValid: false,
      };
    }

    const openingBalance =
      (response.Ds.find(ds => ds.Key === 'Table0')
        ?.Value as ISOATransaction[]) || [];
    const transactions =
      (response.Ds.find(ds => ds.Key === 'Table1')
        ?.Value as ISOATransaction[]) || [];
    const closingBalance =
      (response.Ds.find(ds => ds.Key === 'Table2')
        ?.Value as ISOATransaction[]) || [];
    const pagination =
      (response.Ds.find(ds => ds.Key === 'Table3')
        ?.Value as ISOAPagination[]) || [];

    return {
      openingBalance,
      transactions,
      closingBalance,
      pagination,
      isValid: response.UserValid.ValidUserYN === 'Y',
    };
  }
}
