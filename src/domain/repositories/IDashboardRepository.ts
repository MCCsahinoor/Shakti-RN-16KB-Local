import { IEsambandhLoginTokenEntry } from '../../infrastructure/repositories/Dashboard/Dashboard.interface';
import { AccountStatusEntity } from '../entities/Dashboard/AccountStatus.entities';
import { ApplicableDealerGstInfo } from '../entities/Dashboard/ApplicableDealerGstInfo.entities';
import { ApplicableDealerGstScheme } from '../entities/Dashboard/ApplicableDealerGstScheme.entities';
import { BillingSession } from '../entities/Dashboard/BillingSession.entities';
import { DealerAcknowledgementDetailsEntities } from '../entities/Dashboard/DealerAcknowledgemen.entities';
import { DealerLocationGetEntities } from '../entities/Dashboard/DealerLocationGet.entities';
import { PendingPaymentList } from '../entities/Dashboard/PaymentDue.entities';
import { PayUOnboardingURLList } from '../entities/Dashboard/PayUOnboardingURLList';
import { PrimarySalesGraphEntity } from '../entities/Dashboard/PrimarySalesGraph.entities';
import { PrimarySalesGraphMTDEntity } from '../entities/Dashboard/PrimarySalesGraphMTDEntity';
import { RetailerList } from '../entities/Dashboard/RetailerList.entities';
import {
  ISalesData,
  ISalesEntry,
} from '../entities/Dashboard/SalesComparisonEntity';
import { SalesSecondaryLeads } from '../entities/Dashboard/SalesSecondaryLeads';
import { ACStatusGroupEntity } from '../entities/Dashboard/SubDlrAccountStatus.entities';
import { TransactionAmountsSummary } from '../entities/Dashboard/TransactionSummary.entities';
import { UserMessageEntities } from '../entities/Dashboard/UserMessage.entities';
import { OrderStepDetailsEntity } from '../entities/OrderStepDetails/OrderStepDetails';

export interface IDashboardParams {
  UserId: string;
}

export interface ISecondarySalesData {
  XpLeads: SalesSecondaryLeads;
  RetailProjectLeads: SalesSecondaryLeads;
  Painter: any;
  IDEA: any;
}

export interface IRetailerListCredentials {
  dealerCode: string;
}

export interface IRetailerListDataAll {
  NoOfRecord: number;
  Msg: string;
  ValidUserYN: string;
  RetailerListData: RetailerList[];
}

export interface IBillingSessionCredentials {
  dealerCode: string;
  depotCode?: string;
  app: string;
}

export interface IBillingSessionDataResponse {
  NoOfRecord: number;
  Msg: string;
  ValidUserYN: string;
  url: BillingSession;
}

export interface IAccountStatusCredentials {
  dealerCode: string;
}

export interface IAccountStatusData extends AccountStatusEntity { }

export interface IPrimarySalesGraphCredentials {
  type: string;
}

export interface IPrimarySalesGraphData {
  graphMtdData: PrimarySalesGraphMTDEntity[];
  graphYtdData: PrimarySalesGraphEntity[];
}

export interface ISubDlrAccountStatusData {
  NoOfRecord: number;
  Msg: string;
  ValidUserYN: string;
  data: ACStatusGroupEntity;
}

export interface IDashboardSalesSummaryCredentials {
  dealerCode: string;
}

export interface IDashboardSalesSummaryData {
  MTD: ISalesEntry;
  YTD: ISalesEntry;
  TODAY: ISalesEntry;
  MinDateForSales?: string;
}

export interface IDashboardOrderThroughAppData {
  dealerCode: string;
  OrderId: string;
}

export interface IOrderThroughAppDetails {
  Steps: OrderStepDetailsEntity;
}

export interface IPaymentDuesCredentials {
  dealerCode: string;
}

export interface IPaymentDuesListDataAll {
  NoOfRecord: number;
  Msg: string;
  ValidUserYN: string;
  PendingPaymentListData: PendingPaymentList[];
}

export interface ITransactionSummaryCredentials {
  dealerCode: string;
}

export interface ITransactionSummaryListDataAll {
  NoOfRecord: number;
  Msg: string;
  ValidUserYN: string;
  MTD_Data: TransactionAmountsSummary;
  YTD_Data: TransactionAmountsSummary;
  TODAY_Data: TransactionAmountsSummary;
}

export interface IApplicableDealerGstCnCredentials {
  year: string;
  month: string;
}

export interface IApplicableDealerGstCnDataResponse {
  NoOfRecord: number;
  Msg: string;
  ValidUserYN: string;
  GstInfo: ApplicableDealerGstInfo[];
  GstSchemeData: ApplicableDealerGstScheme[];
}

export interface IInsertDealerGstCnCredentials {
  dealer_code: string;
  year: number;
  month: string;
  gst_cn_yn: string;
  jsonstr: string;
}

export interface IInsertDealerGstCnDataResponse {
  NoOfRecord: number;
  Msg: string;
  ValidUserYN: string;
}

export interface IDealerAcknowledgementDetailsCredentials {
  user_id: string;
  dealer_code: string;
}

export interface IDealerAcknowledgementDetailsData extends DealerAcknowledgementDetailsEntities { }


export interface IEsambandhAcknowledgementUpdateResponse {
  response_code: number;
  response_message: string;
}

export interface IEsambandhAcknowledgementUpdateCredentials {
  user_id: string,
  dealer_code: string,
  ack_id: number,
  ack_agree_yn: string,
}

export interface IUserMessageData {
  NoOfRecord: number;
  Msg: string;
  ValidUserYN: string;
  Data: UserMessageEntities[];
}

export interface IDealerLocationSetCredentials {
  id: number,
  dealer_code: string,
  depot_code: string,
  booking_id: number,
  latitude: number,
  longitude: number,
  accuracy: number
}

export interface IDealerLocationSetData {
  NoOfRecord: number;
  Msg: string;
  ValidUserYN: string;
}

export interface IDealerLocationGetCredentials {
  dealerCode: string;
}

export interface IDealerLocationGetData {
  NoOfRecord: number;
  Msg: string;
  ValidUserYN: string;
  Data: DealerLocationGetEntities;
}

export interface IPayUOnboardingURLCredentials {
  dealerCode: string;
}

export interface IPayUOnboardingURLDsData {
  url: string;
  OnboardedYN: string;
  VisibleYN: string;
}

export interface IPayUOnboardingURLData {
  NoOfRecord: number;
  Msg: string;
  ValidUserYN: string;
  PayUOnboardingURLList?: PayUOnboardingURLList;
  Data?: IPayUOnboardingURLDsData | null;
}

export interface IDashboardRepository {
  GetSecondarySalesData(): Promise<ISecondarySalesData>;
  getEsambandhLoginTokenEntry(credentials: IEsambandhLoginTokenEntry): Promise<any>;
  GetRetailerList(credentials: IRetailerListCredentials): Promise<IRetailerListDataAll>;
  BillingSession(credentials: IBillingSessionCredentials): Promise<IBillingSessionDataResponse>;
  GetAccountStatusDetails(credentials: IAccountStatusCredentials): Promise<IAccountStatusData>;
  GetSalesGraphData(credentials: IPrimarySalesGraphCredentials): Promise<IPrimarySalesGraphData>;
  GetSubDlrAccountStatus(credentials: IAccountStatusCredentials): Promise<ISubDlrAccountStatusData>;
  GetDashboardSalesSummary(credentials: IDashboardSalesSummaryCredentials): Promise<IDashboardSalesSummaryData>;
  GetDashboardCardData(credentials: any): Promise<any>;
  GetOrderThroughAppDetails(credentials: IDashboardOrderThroughAppData): Promise<IOrderThroughAppDetails>;
  GetPaymentDues(credentials: IPaymentDuesCredentials): Promise<IPaymentDuesListDataAll>;
  GetTransactionSummary(credentials: ITransactionSummaryCredentials): Promise<ITransactionSummaryListDataAll>;
  GetApplicableDealerGstCn(credentials: IApplicableDealerGstCnCredentials): Promise<IApplicableDealerGstCnDataResponse>;
  InsertDealerGstCn(credentials: IInsertDealerGstCnCredentials): Promise<IInsertDealerGstCnDataResponse>;
  DealerAcknowledgementDetails(data: IDealerAcknowledgementDetailsCredentials): Promise<IDealerAcknowledgementDetailsData>;
  EsambandhAcknowledgementUpdate(data: IEsambandhAcknowledgementUpdateCredentials): Promise<IEsambandhAcknowledgementUpdateResponse>;
  GetMessage(): Promise<IUserMessageData>;
  DealerLocationSet(credentials: IDealerLocationSetCredentials): Promise<IDealerLocationSetData>;
  DealerLocationGet(credentials: IDealerLocationGetCredentials): Promise<IDealerLocationGetData>;
  GetDashboardSalesInvoiceItemLevel(credentials: any): Promise<any>;
  GetPayUOnboardingURL(credentials: IPayUOnboardingURLCredentials): Promise<IPayUOnboardingURLData>;
}
