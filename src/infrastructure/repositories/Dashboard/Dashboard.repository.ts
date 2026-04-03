import { AccountStatusEntity } from '../../../domain/entities/Dashboard/AccountStatus.entities';
import { BillingSession } from '../../../domain/entities/Dashboard/BillingSession.entities';
import { PrimarySalesGraphEntity } from '../../../domain/entities/Dashboard/PrimarySalesGraph.entities';
import { RetailerList } from '../../../domain/entities/Dashboard/RetailerList.entities';
import { SalesSecondaryLeads } from '../../../domain/entities/Dashboard/SalesSecondaryLeads';
import {
  IAccountStatusCredentials,
  IAccountStatusData,
  IApplicableDealerGstCnCredentials,
  IApplicableDealerGstCnDataResponse,
  IBillingSessionCredentials,
  IBillingSessionDataResponse,
  IDashboardOrderThroughAppData,
  IDashboardParams,
  IDashboardRepository,
  IDashboardSalesSummaryCredentials,
  IDashboardSalesSummaryData,
  IDealerAcknowledgementDetailsCredentials,
  IDealerAcknowledgementDetailsData,
  IDealerLocationGetCredentials,
  IDealerLocationGetData,
  IDealerLocationSetCredentials,
  IDealerLocationSetData,
  IEsambandhAcknowledgementUpdateCredentials,
  IEsambandhAcknowledgementUpdateResponse,
  IInsertDealerGstCnCredentials,
  IInsertDealerGstCnDataResponse,
  IOrderThroughAppDetails,
  IPaymentDuesCredentials,
  IPaymentDuesListDataAll,
  IPayUOnboardingURLCredentials,
  IPayUOnboardingURLData,
  IPrimarySalesGraphCredentials,
  IPrimarySalesGraphData,
  IRetailerListCredentials,
  IRetailerListDataAll,
  ISecondarySalesData,
  ITransactionSummaryCredentials,
  ITransactionSummaryListDataAll,
  IUserMessageData,
} from '../../../domain/repositories/IDashboardRepository';
import { ALL_ENDPOINTS } from '../../adopter/Endpoints/endpoint';
import { PrivateHTTP } from '../../adopter/http/PrivateHttp';
import { PublicHTTP } from '../../adopter/http/PublicHttp';
import { CREATE_FORMDATA } from '../../services/network/network';
import {
  IAccountStatusResponse,
  IApplicableDealerGstCnResponse,
  IBillingSessionResponse,
  IDashboardSalesSummaryResponse,
  IDashboardSecondarySalesData,
  IDealerAcknowledgementDetailsResponse,
  IEsambandhLoginTokenEntry,
  IEsambandhLoginTokenEntryResponse,
  IOrderThroughAppDetailsResponse,
  IPaymentDuesResponse,
  IPrimarySalesGraphResponse,
  IRetailerListResponse,
  ISubDlrAccountStatusResponse,
  ITopFiveTableDataResponse,
  TransactionSummaryResponse,
} from './Dashboard.interface';
import { PrimarySalesGraphMTDEntity } from '../../../domain/entities/Dashboard/PrimarySalesGraphMTDEntity';
import { ACStatusGroupEntity } from '../../../domain/entities/Dashboard/SubDlrAccountStatus.entities';
import { SalesComparisonEntity } from '../../../domain/entities/Dashboard/SalesComparisonEntity';
import { TopFiveOrderThroughApp } from '../../../domain/entities/Dashboard/TopFiveOrderThroughApp.entities';
import { TopFiveInvoice } from '../../../domain/entities/Dashboard/TopFiveInvoice.entities';
import { TopFiveCreditNote } from '../../../domain/entities/Dashboard/TopFiveCreditNote.entities';
import { TopFiveDebitNote } from '../../../domain/entities/Dashboard/TopFiveDebitNote.entities';
import { TopFivePayment } from '../../../domain/entities/Dashboard/TopFivePayment.entities';
import { TopFiveChequeBounce } from '../../../domain/entities/Dashboard/TopFiveChequeBounce.entities';
import { OrderStepDetailsEntity } from '../../../domain/entities/OrderStepDetails/OrderStepDetails';
import { PendingPaymentList } from '../../../domain/entities/Dashboard/PaymentDue.entities';
import {
  ITransactionSummary,
  TransactionAmountsSummary,
} from '../../../domain/entities/Dashboard/TransactionSummary.entities';
import { ApplicableDealerGstScheme } from '../../../domain/entities/Dashboard/ApplicableDealerGstScheme.entities';
import { ApplicableDealerGstInfo } from '../../../domain/entities/Dashboard/ApplicableDealerGstInfo.entities';
import { DealerAcknowledgementDetailsEntities } from '../../../domain/entities/Dashboard/DealerAcknowledgemen.entities';
import { UserMessageEntities } from '../../../domain/entities/Dashboard/UserMessage.entities';
import { DealerLocationGetEntities } from '../../../domain/entities/Dashboard/DealerLocationGet.entities';
import { SalesInvoiceItem } from '../../../domain/entities/Dashboard/SalesInvoiceItem.entities';

export class DashboardRepository implements IDashboardRepository {
  private readonly publicHttp: PublicHTTP;
  private readonly privateHttp: PrivateHTTP;

  constructor() {
    this.publicHttp = new PublicHTTP();
    this.privateHttp = new PrivateHTTP({ allowHeaders: true });
  }

  private mapAndFilterNullItems<T>(items: any[] | undefined | null, mapper: (item: any) => T): T[] {
    return Array.isArray(items) && items.filter(item => item !== null).length > 0 ? items.filter(item => item !== null).map(mapper) : [];
  }

  // GET ESAMBANDH LOGIN TOKEN ENTRY
  async getEsambandhLoginTokenEntry(credentials: IEsambandhLoginTokenEntry): Promise<any> {
    const res = await this.privateHttp.post<IEsambandhLoginTokenEntryResponse>(ALL_ENDPOINTS.EsambandhLoginTokenEntry, credentials);
    return res.data;
  }

  // GET SECONDARY SALES DATA
  async GetSecondarySalesData(): Promise<ISecondarySalesData> {
    const DEFAULT_SALES_LEADS = {
      Recieved_Brgr_Leads: '0',
      Converted_Brgr_Leads: '0',
      Job_Value_Brgr_Leads: '0.00',
      Recieved_Other_Leads: '0',
      Converted_Other_Leads: '0',
      Job_Value_Other_Leads: '0.00',
      TotalRecieved: '0',
      TotalConverted: '0',
      TotalJobValue: '0.00',
    };
    const res = await this.privateHttp.get<IDashboardSecondarySalesData>(ALL_ENDPOINTS.SecondarySales);
    const mainData = res.data;
    return {
      XpLeads: mainData?.XpLeads ? new SalesSecondaryLeads(mainData.XpLeads) : new SalesSecondaryLeads(DEFAULT_SALES_LEADS),
      RetailProjectLeads: mainData?.RetailProjectLeads ? new SalesSecondaryLeads(mainData.RetailProjectLeads) : new SalesSecondaryLeads(DEFAULT_SALES_LEADS),
      Painter: mainData?.Painter || null,
      IDEA: mainData?.IDEA || null,
    };
  }

  // GET RETAILER LIST
  async GetRetailerList(credentials: IRetailerListCredentials): Promise<IRetailerListDataAll> {
    const formData = credentials ? CREATE_FORMDATA(credentials) : null;
    const res = await this.privateHttp.post<IRetailerListResponse>(ALL_ENDPOINTS.GetRetailerList, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
    const mainData = res.data;
    return {
      NoOfRecord: mainData?.NoOfRecord ?? 0,
      Msg: mainData?.Msg?.en ?? '',
      ValidUserYN: mainData?.UserValid.ValidUserYN ?? '',
      RetailerListData: mainData?.Ds?.[0]?.Value?.map((item: any) => new RetailerList(item)) ?? [
        new RetailerList({
          RTLR_CODE: '',
          RTLR_NAME: '',
          SEQ: 0,
          DEPOT_CODE: '',
          listDashboardRetailerModel: '',
        }),
      ],
    };
  }

  // BILLING SESSION
  async BillingSession(credentials: IBillingSessionCredentials): Promise<IBillingSessionDataResponse> {
    const formData = credentials ? CREATE_FORMDATA(credentials) : null;
    const res = await this.privateHttp.post<IBillingSessionResponse>(ALL_ENDPOINTS.BillingSession, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
    const mainData = res.data;
    return {
      NoOfRecord: mainData?.NoOfRecord ?? 0,
      Msg: mainData?.Msg?.en ?? '',
      ValidUserYN: mainData?.UserValid.ValidUserYN ?? '',
      url: mainData?.Ds && mainData?.Ds.length > 0 ? new BillingSession(mainData?.Ds as any) : new BillingSession([{ Key: '', Value: '' }]),
    };
  }

  // GET ACCOUNT STATUS DETAILS
  async GetAccountStatusDetails(credentials: IAccountStatusCredentials): Promise<IAccountStatusData> {
    const formData = credentials ? CREATE_FORMDATA(credentials) : null;
    const res = await this.privateHttp.post<IAccountStatusResponse>(ALL_ENDPOINTS.AccountStatusDetails, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
    const mainData = res.data;
    return mainData ? new AccountStatusEntity(mainData) : new AccountStatusEntity({
      A_c_status: null,
      credit_limit: null,
      os: null,
      available_balance: null,
      cei: null,
      cheques_in_hand: null,
      vid_text: null,
    });
  }

  // GET SALES GRAPH DATA
  async GetSalesGraphData(credentials: IPrimarySalesGraphCredentials): Promise<IPrimarySalesGraphData> {
    const res = await this.privateHttp.get<IPrimarySalesGraphResponse>(ALL_ENDPOINTS.SalesGraphData, { params: credentials });
    const mainData = res.data;
    return {
      graphMtdData: credentials.type === 'mtd' && mainData ? [new PrimarySalesGraphMTDEntity({ graphData: mainData } as any)] : [],
      graphYtdData: credentials.type === 'ytd' && mainData ? [new PrimarySalesGraphEntity({ graphData: mainData } as any)] : [],
    };
  }

  // GET SUB DLR ACCOUNT STATUS
  async GetSubDlrAccountStatus(
    credentials: IAccountStatusCredentials,
  ): Promise<any> {
    const formData = credentials ? CREATE_FORMDATA(credentials) : null;
    const res = await this.privateHttp.post<ISubDlrAccountStatusResponse>(
      ALL_ENDPOINTS.SubDlrAccountStatus,
      formData,
      { headers: { 'Content-Type': 'multipart/form-data' } },
    );
    const mainData = res.data;
    return {
      NoOfRecord: mainData?.NoOfRecord ?? 0,
      Msg: mainData?.Msg?.en ?? '',
      ValidUserYN: mainData?.UserValid.ValidUserYN ?? '',
      data:
        mainData?.Ds && mainData?.Ds.length > 0
          ? new ACStatusGroupEntity(mainData?.Ds[0].Value as any)
          : [],
    };
  }

  // GET Payment dues
  async GetPaymentDues(
    credentials: IPaymentDuesCredentials,
  ): Promise<IPaymentDuesListDataAll> {
    const formData = credentials ? CREATE_FORMDATA(credentials) : null;
    const res = await this.privateHttp.post<IPaymentDuesResponse>(
      ALL_ENDPOINTS.GetPaymentPendingDashboard,
      formData,
      { headers: { 'Content-Type': 'multipart/form-data' } },
    );
    const mainData = res.data;

    return {
      NoOfRecord: mainData?.NoOfRecord ?? 0,
      Msg: mainData?.Msg?.en ?? '',
      ValidUserYN: mainData?.UserValid.ValidUserYN ?? '',
      PendingPaymentListData:
        mainData?.Ds?.PendingPaymentList.map(
          (item: any) => new PendingPaymentList(item),
        ) ?? [],
    };
  }

  // GET Transaction Summary
  async GetTransactionSummary(
    credentials: ITransactionSummaryCredentials,
  ): Promise<ITransactionSummaryListDataAll> {
    const formData = credentials ? CREATE_FORMDATA(credentials) : null;
    const res = await this.privateHttp.post<TransactionSummaryResponse>(
      ALL_ENDPOINTS.GetTransactionSummaryDashboard,
      formData,
      { headers: { 'Content-Type': 'multipart/form-data' } },
    );
    const mainData = res.data;

    return {
      NoOfRecord: mainData?.NoOfRecord ?? 0,
      Msg: mainData?.Msg?.en ?? '',
      ValidUserYN: mainData?.UserValid.ValidUserYN ?? '',
      MTD_Data: mainData?.Ds?.['MTD']
        ? new TransactionAmountsSummary(mainData?.Ds?.['MTD'])
        : new TransactionAmountsSummary({
          invoice_amt: 0,
          credit_note_scheme_amt: 0,
          credit_note_other_amt: 0,
          debit_note_amt: 0,
          payment_amt: 0,
          cheque_bounce_amt: 0,
        }),
      YTD_Data: mainData?.Ds?.['YTD']
        ? new TransactionAmountsSummary(mainData?.Ds?.['YTD'])
        : new TransactionAmountsSummary({
          invoice_amt: 0,
          credit_note_scheme_amt: 0,
          credit_note_other_amt: 0,
          debit_note_amt: 0,
          payment_amt: 0,
          cheque_bounce_amt: 0,
        }),
      TODAY_Data: mainData?.Ds?.['TODAY']
        ? new TransactionAmountsSummary(mainData?.Ds?.['TODAY'])
        : new TransactionAmountsSummary({
          invoice_amt: 0,
          credit_note_scheme_amt: 0,
          credit_note_other_amt: 0,
          debit_note_amt: 0,
          payment_amt: 0,
          cheque_bounce_amt: 0,
        }),
    };
  }
  // GET DASHBOARD SALES SUMMARY
  async GetDashboardSalesSummary(
    credentials: IDashboardSalesSummaryCredentials,
  ): Promise<IDashboardSalesSummaryData> {
    const res = await this.privateHttp.post<IDashboardSalesSummaryResponse>(ALL_ENDPOINTS.DashboardSalesSummary, null, { params: credentials });
    const mainData = res.data;
    const minDateForSales = mainData?.salesViewChildCNTModel?.MinDateForSales;
    const salesEntity = new SalesComparisonEntity(
      mainData?.SalesViewList ?? [],
    );
    return {
      MTD: salesEntity.getMTD() ?? [],
      YTD: salesEntity.getYTD() ?? [],
      TODAY: salesEntity.getToday() ?? [],
      MinDateForSales: minDateForSales,
    };
  }


  // GET DASHBOARD CARD DATA
  async GetDashboardCardData(credentials: IDashboardSalesSummaryCredentials): Promise<any> {
    const formData = credentials ? CREATE_FORMDATA(credentials) : null;
    const res = await this.privateHttp.post<ITopFiveTableDataResponse>(ALL_ENDPOINTS.GetDashboardCardData, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
    const mainData = res.data;
    return {
      OrderThroughApp: this.mapAndFilterNullItems(
        mainData?.OrderThroughApp,
        item => new TopFiveOrderThroughApp(item),
      ),
      Invoice: this.mapAndFilterNullItems(
        mainData?.Invoice,
        item => new TopFiveInvoice(item),
      ),
      CreditNotes: this.mapAndFilterNullItems(
        mainData?.CreditNotes,
        item => new TopFiveCreditNote(item),
      ),
      DebitNotes: this.mapAndFilterNullItems(
        mainData?.DebitNotes,
        item => new TopFiveDebitNote(item),
      ),
      Payment: this.mapAndFilterNullItems(
        mainData?.Payment,
        item => new TopFivePayment(item),
      ),
      ChequeBounces: this.mapAndFilterNullItems(
        mainData?.ChequeBounces,
        item => new TopFiveChequeBounce(item),
      ),
    };
  }

  async GetOrderThroughAppDetails(credentials: IDashboardOrderThroughAppData): Promise<IOrderThroughAppDetails> {
    const res = await this.privateHttp.post<IOrderThroughAppDetailsResponse>(ALL_ENDPOINTS.GetOrderThroughAppDetails, {}, { params: credentials });
    return {
      Steps: res.data && res.data.Data && res.data.Data.length > 0 ? new OrderStepDetailsEntity(res.data.Data) : new OrderStepDetailsEntity([]),
    };
  }


  async GetApplicableDealerGstCn(data: IApplicableDealerGstCnCredentials): Promise<IApplicableDealerGstCnDataResponse> {
    const res = await this.privateHttp.post<IApplicableDealerGstCnResponse>(ALL_ENDPOINTS.GetApplicableDealerGstCn, data, { headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8' } });
    const mainData = res.data;
    return {
      NoOfRecord: mainData?.NoOfRecord ?? 0,
      Msg: mainData?.Msg?.en ?? '',
      ValidUserYN: mainData?.UserValid.ValidUserYN ?? '',
      GstInfo: mainData?.Ds && mainData?.Ds[0] && mainData?.Ds[0].Value && mainData?.Ds[0].Value.length > 0 ? mainData?.Ds?.[0]?.Value?.map((item: any) => new ApplicableDealerGstInfo(item)) : [],
      GstSchemeData: mainData?.Ds && mainData?.Ds[1] && mainData?.Ds[1].Value && mainData?.Ds[1].Value.length > 0 ? mainData?.Ds?.[1]?.Value?.map((item: any) => new ApplicableDealerGstScheme(item)) : [],
    };
  }

  async InsertDealerGstCn(data: IInsertDealerGstCnCredentials): Promise<IInsertDealerGstCnDataResponse> {
    const res = await this.privateHttp.post<any>(ALL_ENDPOINTS.InsertDealerGstCn, data, { headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8' } });
    const mainData = res.data;
    return {
      NoOfRecord: mainData?.NoOfRecord ?? 0,
      Msg: mainData?.Msg?.en ?? '',
      ValidUserYN: mainData?.UserValid.ValidUserYN ?? '',
    };
  }


  async DealerAcknowledgementDetails(data: IDealerAcknowledgementDetailsCredentials): Promise<IDealerAcknowledgementDetailsData> {
    const res = await this.privateHttp.post<IDealerAcknowledgementDetailsResponse>(ALL_ENDPOINTS.DealerAcknowledgementDetails, data);
    const mainData = res.data;
    if (!mainData) {
      throw new Error('No data returned from DealerAcknowledgementDetails API');
    }
    return new DealerAcknowledgementDetailsEntities(mainData);
  }

  async EsambandhAcknowledgementUpdate(data: IEsambandhAcknowledgementUpdateCredentials): Promise<IEsambandhAcknowledgementUpdateResponse> {
    const res = await this.privateHttp.post<any>(ALL_ENDPOINTS.EsambandhAcknowledgementUpdate, data);
    return res.data;
  }

  async GetMessage(): Promise<IUserMessageData> {
    const res = await this.privateHttp.get<any>(ALL_ENDPOINTS.GetMessage);
    const mainData = res.data;
    return {
      NoOfRecord: mainData?.NoOfRecord ?? 0,
      Msg: mainData?.Msg?.en ?? '',
      ValidUserYN: mainData?.UserValid.ValidUserYN ?? '',
      Data: mainData?.Ds && mainData?.Ds[0] && mainData?.Ds[0].Value && mainData?.Ds[0].Value.length > 0 ? mainData?.Ds?.[0]?.Value?.map((item: any) => new UserMessageEntities(item)) : []
    };
  }

  async DealerLocationSet(credentials: IDealerLocationSetCredentials): Promise<IDealerLocationSetData> {
    const res = await this.privateHttp.post<any>(ALL_ENDPOINTS.DealerLocationSet, credentials);
    const mainData = res.data;
    return {
      NoOfRecord: mainData?.NoOfRecord ?? 0,
      Msg: mainData?.Msg?.en ?? '',
      ValidUserYN: mainData?.UserValid.ValidUserYN ?? '',
    };
  }

  async DealerLocationGet(credentials: IDealerLocationGetCredentials): Promise<IDealerLocationGetData> {
    const res = await this.privateHttp.post<any>(ALL_ENDPOINTS.APIDealerLocationGet, null, { params: credentials });
    const mainData = res.data;
    return {
      NoOfRecord: mainData?.NoOfRecord ?? 0,
      Msg: mainData?.Msg?.en ?? '',
      ValidUserYN: mainData?.UserValid.ValidUserYN ?? '',
      Data: mainData?.Ds ? (mainData?.Ds[0] && new DealerLocationGetEntities(mainData?.Ds[0])) : null
    };
  }

  async GetDashboardSalesInvoiceItemLevel(credentials: any): Promise<any> {
    const formData = credentials ? CREATE_FORMDATA(credentials) : null;
    const res = await this.privateHttp.post<any>(ALL_ENDPOINTS.GetDashboardSalesInvoiceItemLevel, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
    const mainData = res.data;
    return {
      NoOfRecord: mainData?.NoOfRecord ?? 0,
      Msg: mainData?.Msg?.en ?? '',
      ValidUserYN: mainData?.UserValid.ValidUserYN ?? '',
      Data: mainData?.Ds && mainData?.Ds[0] && mainData?.Ds[0].Value && mainData?.Ds[0].Value.length > 0 ? mainData?.Ds?.[0]?.Value?.map((item: any) => new SalesInvoiceItem(item)) : null
    };
  }
  async GetPayUOnboardingURL(credentials: IPayUOnboardingURLCredentials): Promise<IPayUOnboardingURLData> {
    const res = await this.privateHttp.post<any>(ALL_ENDPOINTS.GetPayUOnboardingURL, null, {
      params: credentials,
    });
    // Handle both direct response and wrapped { data: {...} } format
    const mainData = res?.data?.data ?? res?.data;
    const ds = mainData?.Ds ?? mainData?.ds;
    let data: IPayUOnboardingURLData['Data'] = null;

    // Handle Ds as direct object (url, OnboardedYN, VisibleYN)
    if (ds && typeof ds === 'object' && !Array.isArray(ds) && (ds.url || ds.Url)) {
      data = {
        url: ds.url ?? ds.Url ?? '',
        OnboardedYN: ds.OnboardedYN ?? ds.onboardedYN ?? 'N',
        VisibleYN: ds.VisibleYN ?? ds.visibleYN ?? 'N',
      };
    }
    // Handle Ds as array format (Ds[0].Value)
    else if (ds && Array.isArray(ds) && ds[0]?.Value?.length > 0) {
      const firstItem = ds[0].Value[0];
      data = {
        url: firstItem?.url ?? firstItem?.Url ?? '',
        OnboardedYN: firstItem?.OnboardedYN ?? firstItem?.onboardedYN ?? 'N',
        VisibleYN: firstItem?.VisibleYN ?? firstItem?.visibleYN ?? 'N',
      };
    }

    return {
      NoOfRecord: mainData?.NoOfRecord ?? 0,
      Msg: mainData?.Msg?.en ?? '',
      ValidUserYN: mainData?.UserValid?.ValidUserYN ?? '',
      Data: data,
    };
  }
}
