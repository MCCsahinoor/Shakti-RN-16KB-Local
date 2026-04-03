import {SellOutdata} from '../../../domain/entities/Miscellaneous/SellOut/SellOut';
import {SellOutDetails} from '../../../domain/entities/Miscellaneous/SellOut/SellOutDetails';
import {
  I_SellOut_Details_Request,
  I_SellOut_Scheme_Request,
  ISellOutSchemeRepository,
} from '../../../domain/repositories/ISellOutRepository';
import {ALL_ENDPOINTS} from '../../adopter/Endpoints/endpoint';
import {PrivateHTTP} from '../../adopter/http/PrivateHttp';

export class SellOutRepository implements ISellOutSchemeRepository {
  private readonly privateHttp: PrivateHTTP;
  private readonly privateHttpWithHeaders: PrivateHTTP;

  private readonly deviceInfo: any;
  private readonly token: any;
  private readonly userDetails: any;

  constructor() {
    this.privateHttp = new PrivateHTTP({allowHeaders: false});
    this.privateHttpWithHeaders = new PrivateHTTP({allowHeaders: true});
  }

  async getSellOutScheme(data: I_SellOut_Scheme_Request): Promise<any> {
    const res = await this.privateHttp.get<any>(ALL_ENDPOINTS.GetSOSchemeList, {
      params: data,
    });

    const sellOutSchemeData = res.data?.Ds?.[0]?.Value || [];

    return {
      NoOfRecord: res.data?.NoOfRecord ?? 0,
      ValidUserYN: res.data?.UserValid?.ValidUserYN ?? '',
      data: sellOutSchemeData.map((item: any) => new SellOutdata(item)),
    };
  }

  async getSellOutDetails(data: I_SellOut_Details_Request): Promise<any> {
    const res = await this.privateHttpWithHeaders.post<any>(
      ALL_ENDPOINTS.GetPainterSelloutDetails,

      {},
      {params: data},
    );
    console.log('this is res', res);
    const sellOutDetailsData = res.data?.Ds?.Data;
    console.log('this is  sells out  data--->>>', sellOutDetailsData);

    return {
      NoOfRecord: res.data?.NoOfRecord ?? 0,
      ValidUserYN: res.data?.UserValid?.ValidUserYN ?? '',
      data: sellOutDetailsData,
    };
  }
}
