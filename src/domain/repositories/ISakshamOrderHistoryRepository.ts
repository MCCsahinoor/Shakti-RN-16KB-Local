import {DistributorApplicableDealerListResponse} from '../entities/SakshamCCDistributor/DistributorApplicableDealerListResponse.entities';
import {DistGetListResponse} from '../entities/SakshamCCDistributor/DistGetListResponse.entities';

export interface ISakshamOrderHistoryRepository {
  GetDistributorApplicableDealerList(
    params: GetDistributorApplicableDealerListParams,
  ): Promise<DistributorApplicableDealerListResponse>;
  DistGetList(params: DistGetListParams): Promise<DistGetListResponse>;
}

export interface GetDistributorApplicableDealerListParams {
  Dlr_Code: string;
}

export interface DistGetListParams {
  dist_code: string;
  rtlr_code: string;
  status_code: string;
  frm_dt: string;
  to_dt: string;
}
