import { GetDashboardPntrWiseLeadDtlsData } from '../../../domain/entities/MasterPainter/GetDashboardPntrWiseLeadDtlsData';
import { LWPointData } from '../../../domain/entities/MasterPainter/LWPointData';
import { MasterPainterData } from '../../../domain/entities/MasterPainter/MasterPainterData';
import { ToolPurchasedData } from '../../../domain/entities/MasterPainter/ToolPurchasedData';
import { AccessoriesReqListEntity, BankDetailsEntity, PainterColorAppDetailsEntity, PainterDetailsEntity, PainterIdeaLinkListEntity, PainterSelloutGiftEntity, PainterSelloutPaymentEntity } from '../../../domain/entities/Painter/PainterDetails.entities';
import {
  I_LWPoint_Request,
  I_MasterPainter_Request,
  I_AccessoriesReqList_Request,
  I_AccessoriesReqList_Response,
  I_ToolPurchased_Request,
  IPainterDetailsResponse,
  IPaintersRepository,
  I_PainterIdeaLinkList_Request,
  I_PainterIdeaLinkList_Response,
  I_PainterSellOut_Gift_Response,
  I_PainterColorAppDetails_Response,
  I_PainterSellout_Payment_Response,
  I_Get_Dashboard_Pntr_Wise_Lead_Dtls_Request,
} from '../../../domain/repositories/IPaintersRepository';
import { ALL_ENDPOINTS } from '../../adopter/Endpoints/endpoint';
import { PrivateHTTP } from '../../adopter/http/PrivateHttp';
import { AccessoriesReqList, BankDetails, I_PainterColorAppDetails_Request, I_PainterSellout_Gift_Request, IAccessoriesReqListResponse, IPainterColorAppDetailsResponse, IPainterDetails, IPainterDetailsReq, IPainterIdeaLinkListResponse, IPainterSellout_Gift_Response, IPainterSelloutPaymentResponse, PainterColorAppDetailsList, PainterIdeaLinkList, PainterSellout_Gift_List, PaymentList } from './Painter.interface';

export class PaintersRepository implements IPaintersRepository {
  private readonly privateHttp: PrivateHTTP;
  private readonly privateHttpWithHeaders: PrivateHTTP;

  constructor() {
    this.privateHttp = new PrivateHTTP({ allowHeaders: true });
    this.privateHttpWithHeaders = new PrivateHTTP({ allowHeaders: true });
  }

  async getPainterDetails(
    credentials: IPainterDetailsReq,
  ): Promise<IPainterDetailsResponse> {
    const res = await this.privateHttpWithHeaders.get<IPainterDetails>(
      ALL_ENDPOINTS.GetPainterDetails,
      { params: credentials },
    );
    const mainData = res.data;
    return {
      NoOfRecord: mainData?.NoOfRecord ?? 0,
      Msg: mainData?.Msg?.en ?? '',
      ValidUserYN: mainData?.UserValid.ValidUserYN ?? '',
      data:
        mainData?.Ds && mainData?.Ds.length > 0
          ? new PainterDetailsEntity(mainData?.Ds[0].Value as any)
          : new PainterDetailsEntity([]),
    };
  }

  async getMasterPainterDetails(
    painterdata: I_MasterPainter_Request,
  ): Promise<any> {
    const res = await this.privateHttp.get<any>(
      ALL_ENDPOINTS.GetPainterListSearch_Vr1,
      { params: painterdata },
    );

    const masterPainterData = res.data?.Ds?.[0]?.Value || [];

    return {
      NoOfRecord: res.data?.NoOfRecord ?? 0,
      ValidUserYN: res.data?.UserValid.ValidUserYN ?? '',
      data: masterPainterData.map((item: any) => new MasterPainterData(item)),
    };
  }

  async getLWPoint(lwPointdata: I_LWPoint_Request): Promise<any> {
    const res = await this.privateHttp.get<any>(
      ALL_ENDPOINTS.GetPainterSecondarySales,
      { params: lwPointdata },
    );

    const lwPointData = res.data?.Ds?.[0]?.Value || [];

    return {
      NoOfRecord: res.data?.NoOfRecord ?? 0,
      ValidUserYN: res.data?.UserValid?.ValidUserYN ?? '',
      data: lwPointData.map((item: any) => new LWPointData(item)),
    };
  }

  async getToolPurchased(data: I_ToolPurchased_Request): Promise<any> {
    const res = await this.privateHttp.get<any>(
      ALL_ENDPOINTS.GetPainterToolsPurchased,
      { params: data },
    );

    const toolPurchasedData = res.data?.Ds?.[0]?.Value || [];

    return {
      NoOfRecord: res.data?.NoOfRecord ?? 0,
      ValidUserYN: res.data?.UserValid?.ValidUserYN ?? '',
      data: toolPurchasedData.map((item: any) => new ToolPurchasedData(item)),
    };
  }

  async getAccessoriesReqList(data: I_AccessoriesReqList_Request): Promise<I_AccessoriesReqList_Response> {
    const res = await this.privateHttpWithHeaders.post<IAccessoriesReqListResponse>(ALL_ENDPOINTS.GetAccessoriesReqList, null, { params: data });
    const mainData = res.data;
    return {
      NoOfRecord: mainData?.NoOfRecord ?? 0,
      Msg: mainData?.Msg?.en ?? '',
      ValidUserYN: mainData?.UserValid.ValidUserYN ?? '',
      data: mainData?.Ds && mainData?.Ds.length > 0 ? mainData?.Ds.map((item: any) => new AccessoriesReqListEntity(item as AccessoriesReqList)) : [],
    };
  }

  async getPainterIdeaLinkList(data: I_PainterIdeaLinkList_Request): Promise<I_PainterIdeaLinkList_Response> {
    const res = await this.privateHttpWithHeaders.post<IPainterIdeaLinkListResponse>(ALL_ENDPOINTS.GetPainterIdeaLinkList, null, { params: data });
    const mainData = res.data;

    return {
      NoOfRecord: mainData?.NoOfRecord ?? 0,
      Msg: mainData?.Msg?.en ?? '',
      ValidUserYN: mainData?.UserValid.ValidUserYN ?? '',
      data: mainData?.Ds && mainData?.Ds.length > 0 ? mainData?.Ds.map((item: any) => new PainterIdeaLinkListEntity(item as PainterIdeaLinkList)) : [],
    };
  }

  async getPainterSelloutGiftList(data: I_PainterSellout_Gift_Request): Promise<I_PainterSellOut_Gift_Response> {
    const res = await this.privateHttpWithHeaders.post<IPainterSellout_Gift_Response>(ALL_ENDPOINTS.GetPainterSelloutGift, null, { params: data });
    const mainData = res.data;
    console.log('mainData', mainData);

    return {
      NoOfRecord: mainData?.NoOfRecord ?? 0,
      Msg: mainData?.Msg?.en ?? '',
      ValidUserYN: mainData?.UserValid.ValidUserYN ?? '',
      data: mainData?.Ds && mainData?.Ds.length > 0 ? mainData?.Ds.map((item: any) => new PainterSelloutGiftEntity(item as PainterSellout_Gift_List)) : [],
    };
  }

  async getPainterColorAppDetails(data: I_PainterColorAppDetails_Request): Promise<I_PainterColorAppDetails_Response> {
    const res = await this.privateHttpWithHeaders.post<IPainterColorAppDetailsResponse>(ALL_ENDPOINTS.GetPainterColorAppDetails, null, { params: data });
    const mainData = res.data;
    console.log('mainData', mainData);
    return {
      NoOfRecord: mainData?.NoOfRecord ?? 0,
      Msg: mainData?.Msg?.en ?? '',
      ValidUserYN: mainData?.UserValid.ValidUserYN ?? '',
      data: mainData?.Ds?.Data && mainData?.Ds?.Data?.length > 0 ? mainData?.Ds.Data.map((item: any) => new PainterColorAppDetailsEntity(item as PainterColorAppDetailsList)) : [],
    };
  }

  async getPainterSelloutPayment(data: I_PainterSellout_Gift_Request): Promise<I_PainterSellout_Payment_Response> {
    const res = await this.privateHttpWithHeaders.post<IPainterSelloutPaymentResponse>(ALL_ENDPOINTS.GetPainterSelloutPayment, null, { params: data });
    const mainData = res.data;
    console.log('mainData', mainData);
    return {
      NoOfRecord: mainData?.NoOfRecord ?? 0,
      Msg: mainData?.Msg?.en ?? '',
      ValidUserYN: mainData?.UserValid.ValidUserYN ?? '',
      paymentList: mainData?.Ds?.PaymentList && mainData?.Ds?.PaymentList?.length > 0 ? mainData?.Ds.PaymentList.map((item: any) => new PainterSelloutPaymentEntity(item as PaymentList)) : [],
      bankDetails: mainData?.Ds?.BankDetails ? [new BankDetailsEntity(mainData?.Ds.BankDetails as BankDetails)] : [],
      // bankDetails: mainData?.Ds?.BankDetails ? new BankDetailsEntity(mainData?.Ds.BankDetails as BankDetails) : new BankDetailsEntity()
    };
  }
  async GetDashboardPntrWiseLeadDtls(
    painterdata: I_Get_Dashboard_Pntr_Wise_Lead_Dtls_Request,
  ): Promise<any> {
    const res = await this.privateHttp.post<any>(
      ALL_ENDPOINTS.GetDashboardPntrWiseLeadDtls,
      null,
      { params: painterdata },
    );

    const masterPainterWiseData = res.data?.Ds || [];
    return {
      NoOfRecord: res.data?.NoOfRecord ?? 0,
      ValidUserYN: res.data?.UserValid.ValidUserYN ?? '',
      data: masterPainterWiseData.map((item: any) => new GetDashboardPntrWiseLeadDtlsData(item)),
    };
  }
}
