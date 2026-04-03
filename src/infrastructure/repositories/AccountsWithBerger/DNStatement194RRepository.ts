import {
  IDNStatement194RRepository,
  IGetDNDetailsParams,
} from '../../../domain/repositories/IDNStatement194RRepository';
import {ALL_ENDPOINTS} from '../../adopter/Endpoints/endpoint';
import {PrivateHTTP} from '../../adopter/http/PrivateHttp';
import {DNDetailsResponse} from '../../../domain/entities/AccountsWithBerger/DNDetailsResponse.entities';

interface IGetDNDetailsResponse {
  UserValid: {ValidUserYN: string};
  NoOfRecord: number;
  UsedToken: number;
  Ds: {
    Table: Array<{
      dnrd_srl_no: number;
      dnrd_depot_code: string;
      dnrd_scheme_code: string;
      sch_scheme_name: string;
      dnrd_gift_code: string;
      gf_gift_name: string;
      dnrd_dealer_code: string;
      dnrd_site_code: string;
      dnrd_advice_type: string;
      dnrd_advice_no: string;
      dnrd_advice_date: string;
      dnrd_desp_qty: number;
      dnrd_desp_rate: number;
      total_desp_amount: number;
      dnrd_dn_amount: number;
      dnrd_order_srl: string;
      dnrd_release_date: string;
      dnrd_dn_no: string;
    }>;
  };
  Msg: Record<string, string>;
  ObjStr: string;
  Extra_string: string;
  CorrectionFlag: string;
  MismatchReason: string;
  SfTokenType: string;
  PainterCode: string;
  PainterMobileNo: string;
  PainterName: string;
  CreatedTimestamp: string;
  DealerName: string;
}

export class DNStatement194RRepository implements IDNStatement194RRepository {
  private readonly privateHttp: PrivateHTTP = new PrivateHTTP();

  async getDNDetails(params: IGetDNDetailsParams): Promise<any> {
    const res = await this.privateHttp.get<IGetDNDetailsResponse>(
      ALL_ENDPOINTS.GetDNDetails,
      {params},
    );
    if (
      !res?.data?.UserValid?.ValidUserYN ||
      res.data.UserValid.ValidUserYN !== 'Y' ||
      !res.data.Ds?.Table?.length
    ) {
      return new DNDetailsResponse([]);
    }
    return new DNDetailsResponse(res.data.Ds.Table);
  }
}
