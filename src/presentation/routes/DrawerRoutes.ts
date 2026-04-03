import { I_ROUTE_DATA } from './AllNavigation.interface';
import { COMMON_APP_ROUTE_NAME } from './CommonAppRoutes';
import HomeScreen from '../screen/Home/Home';
import UiScreen from '../screen/UIScreens/UiScreen';
import CN85 from '../screen/ColorBank/CN85/CN85';
import AMC from '../screen/ColorBank/AMC/AMC';
import Complaint from '../screen/ColorBank/Complaint/Complaint';
import ConsumerSamplingList from '../screen/ConsumerSampling/ConsumerSamplingList';
import PriceList from '../screen/Sales/Price List/PriceList';
import ConsumerSamplingDetails from '../screen/ConsumerSampling/ConsumerSamplingDetails';
import PremierRetailContractor from '../screen/PremierRetailContractor/PremierRetailContractor';
import AccountStatement from '../screen/AccountsWithBerger/AccountStatement/AccountStatement';
import SchemeReconcilation from '../screen/AccountsWithBerger/SchemeReconcilation/SchemeReconcilation';
import DeliveryLocation from '../screen/AccountsWithBerger/DeliveryLocation/DeliveryLocation';
import CNDNSummary from '../screen/AccountsWithBerger/CNDNSummary/CNDNSummary';
import ChequeInventory from '../screen/AccountsWithBerger/ChequeInventory/ChequeInventory';
import ClosingConfirmation from '../screen/AccountsWithBerger/ClosingConfirmation/ClosingConfirmation';
import DNStatement194R from '../screen/AccountsWithBerger/DNStatement194R/DNStatement194R';
import PendingCN from '../screen/ValueToken/PendingCN/PendingCN';
import ValueTokenCN from '../screen/ValueToken/ValueTokenCN/ValueTokenCN';
import SchemeDocs from '../screen/Schemes/SchemeDocs';
import DepotStockList from '../screen/Sales/DepotStock/DepotStockList';
import AccountReconciliation from '../screen/ReconciliationSuite/AccountReconciliation/AccountReconciliation';
import SalesTeamList from '../screen/Sales/SalesTeam/SalesTeamList';
import SchemeReconciliation from '../screen/ReconciliationSuite/SchemeReconciliation/SchemeReconciliation';
import GrossMarginReconciliation from '../screen/ReconciliationSuite/GrossMarginReconciliation/GrossMarginReconciliation';
import BillingInfo from '../screen/SakshamCCDistributor/BillingInfo/BillingInfo';
import BillingDetails from '../screen/SakshamCCDistributor/BillingInfo/BillingDetails';
import InvoiceConfiguration from '../screen/SakshamCCDistributor/InvoiceConfiguration/InvoiceConfiguration';
import DisplayScheme from '../screen/Schemes/DisplayScheme/DisplayScheme';
import RedemptionStatus from '../screen/Schemes/RedemptionStatus/RedemptionStatus';
import CreditStatus from '../screen/Sales/CreditStatus/CreditStatus';
import ColorCatalogue from '../screen/Utility/ColorCatalogue/ColorCatalogue';
import ShadeCards from '../screen/Utility/ShadeCard/ShadeCards';
import XpTools from '../screen/Utility/XpTools/XpTools';
import Products from '../screen/Utility/Products/Products';
import PainterLiftingCofirmationScheme from '../screen/Schemes/PainterLiftingConfirmation/PainterLiftingCofirmationScheme';
import TrialCouponsCN from '../screen/TrialCoupons/TrialCouponsCN/TrialCouponsCN';
import SakshamDiscount from '../screen/SakshamCCDistributor/SakshamDiscount/SakshamDiscount';
import SakshamOrderDashboardLvl1 from '../screen/SakshamCCDistributor/SakshamOrderDashboard/SakshamOrderDashboardLvl1';
import SakshamInvoiceHistory from '../screen/SakshamCCDistributor/SakshamInvoiceHistory/SakshamInvoiceHistory';
import SakshamRetailerStock from '../screen/SakshamCCDistributor/SakshamRetailerStck/SakshamRetailerStock';
import CCDistDiscount from '../screen/SakshamCCDistributor/CCDistDiscount/CCDistDiscount';
import CCDistDespatchHistory from '../screen/SakshamCCDistributor/CCDistDespatchHistory/CCDistDespatchHistory';
import ScanTrialCoupons from '../screen/TrialCoupons/ScanTrialCoupons/ScanTrialCoupons';
import MasterPainters from '../screen/Painter/MasterPainters/MasterPainter';
import CCDistOrderList from '../screen/SakshamCCDistributor/CCDistOrderEntry/CCDistOrderList';
import ScratchAndWin from '../screen/RewardProgramming/ScratchAndWin/ScratchAndWin';
import EValueCN from '../screen/E-Val/E-Value_CN/EValueCN';
import EValPendingCNList from '../screen/E-Val/PendingCN/PendingCNList';
import TokenEncashment from '../screen/E-Val/TokenEncashment/TokenEncashment';
import QuotationLogList from '../screen/CBTintMaster/QuotationLog/QuotationLogList';
import ColorMixerFormulaAndQuote from '../screen/CBTintMaster/ColorMixer/FormulaAndQuote';
import CCDistMapping from '../screen/SakshamCCDistributor/CCDistMapping/CCDistMapping';
import CCDistOrderApproval from '../screen/SakshamCCDistributor/CCDistOrderApproval/CCDistOrderApproval';
import CCDistDespatch from '../screen/SakshamCCDistributor/CCDistCreateDespatch/CCDistDespatch';
import SakshamUnservicedOrderRetailers from '../screen/SakshamCCDistributor/SakshamUnservicedOrder/SakshamUnservicedOrderRetailers';
import SakshamInvoices from '../screen/SakshamCCDistributor/SakshamCreateInvoice/SakshamInvoices';
import SubDealerKyc from '../screen/Miscellaneous/SubDealerKyc/SubDealerKyc';
import SakshamOrderApproval from '../screen/SakshamCCDistributor/SakshamOrderApproval/SakshamOrderApproval';
import SakshamOrderHistory from '../screen/SakshamCCDistributor/SakshamOrderHistory/SakshamOrderHistory';
import ContractorApproval from '../screen/ContractorApproval/ContractorApproval';
import ProspectSiteList from '../screen/ProspectSite/prospectSiteList';
import CBTintConfig from '../screen/CBTintMaster/PriceMarkup/CBTintConfig';
import ScratchAndWinHistory from '../screen/RewardProgramming/SratchAndWinHistory/ScratchAndWinHistory';
import MultiUserList from '../screen/Miscellaneous/MultiUser/MultiUserList';
import IdeaLeadsList from '../screen/Miscellaneous/IdeaLeads/IdeaLeadsList';
import ContractorTerm from '../screen/Miscellaneous/ContractorTerm/ContractorTerm';
import UrbanOrder from '../screen/Miscellaneous/UrbanOrder/UrbanOrder';
import SiteSamplingList from '../screen/Miscellaneous/SiteSampling/SiteSamplingList';
import SiteSamplingDetails from '../screen/Miscellaneous/SiteSampling/SiteSamplingDetails';
import PendingCNList from '../screen/TrialCoupons/PendingCN/PendingCNList';
import ShopMeet from '../screen/Miscellaneous/ShopMeet/ShopMeet';
import Sellout from '../screen/Miscellaneous/SellOut/sellOutList';
import MyProfile from '../screen/MyProfile/MyProfile';
import SakshamOrderList from '../screen/SakshamCCDistributor/SakshamOrderEntry/SakshamOrderList';
import SakshamStockReceipt from '../screen/SakshamCCDistributor/SakshamStockReceipt/SakshamStockReceipt';
import TMSDashboard from '../screen/TMS/TMSDashboard/TMSDashboard';
import ValueTokenEncasement from '../screen/ValueTokenEncashment/ValueTokenEncashment';
import InfluencerSiteApproval from '../screen/Miscellaneous/InfluencerSiteApproval/InfluencerSiteApproval';
import InfluencerSiteMRApproval from '../screen/Miscellaneous/InfluencerSiteMRApproval/InfluencerSiteMRApproval';
import SiteMaterialApproval from '../screen/SiteMaterialApproval/SiteMaterialApproval';
import UrbanSiteApproval from '../screen/Miscellaneous/UrbanSiteApproval/UrbanSiteApproval';
import LeadDashboard from '../screen/XpLead/LeadSummaryDashboard/LeadDashboard';
import PrimarySales from '../screen/PrimarySalesDetails/PrimarySales';
import RedeemReward from '../screen/LoyaltyReward/RedeemReward/RedeemReward';
import RewardHistory from '../screen/LoyaltyReward/RewardHistory/RewardHistory';
import FeedbackComponent from '../screen/DealerFeedback/FeedbackComponent';
import FeedbackList from '../screen/DealerFeedback/FeedbackList';
import IdeaApproval from '../screen/Miscellaneous/IdeaApproval/IdeaApproval';
import FlexMonitoring from '../screen/Schemes/FlexMonitoring/FlexMonitoring';
import PainterLiftingActivation from '../screen/PainterliftingActivation/PainterliftingActivation';
import PrimaryLinkedSecondary from '../screen/PrimaryLinkedSecondary/PrimaryLinkedSecondary';

export const DRAWER_ROUTES: I_ROUTE_DATA[] = [
  { name: COMMON_APP_ROUTE_NAME.HomeScreen, component: HomeScreen },
  { name: COMMON_APP_ROUTE_NAME.UIKitScreen, component: UiScreen },
  { name: COMMON_APP_ROUTE_NAME.CN85, component: CN85 },
  { name: COMMON_APP_ROUTE_NAME.AMC, component: AMC },
  { name: COMMON_APP_ROUTE_NAME.ColorCatalogue, component: ColorCatalogue },
  { name: COMMON_APP_ROUTE_NAME.ShadeCards, component: ShadeCards },
  { name: COMMON_APP_ROUTE_NAME.RedemptionStatus, component: RedemptionStatus },
  { name: COMMON_APP_ROUTE_NAME.DisplayScheme, component: DisplayScheme },
  { name: COMMON_APP_ROUTE_NAME.XpTools, component: XpTools },
  { name: COMMON_APP_ROUTE_NAME.Products, component: Products },
  { name: COMMON_APP_ROUTE_NAME.Complaint, component: Complaint },
  {
    name: COMMON_APP_ROUTE_NAME.ConsumerSamplingList,
    component: ConsumerSamplingList,
  },
  { name: COMMON_APP_ROUTE_NAME.PriceList, component: PriceList },
  {
    name: COMMON_APP_ROUTE_NAME.ConsumerSamplingDetails,
    component: ConsumerSamplingDetails,
  },
  {
    name: COMMON_APP_ROUTE_NAME.PremierRetailContractor,
    component: PremierRetailContractor,
  },
  { name: COMMON_APP_ROUTE_NAME.AccountStatement, component: AccountStatement },
  {
    name: COMMON_APP_ROUTE_NAME.SchemeReconcilation,
    component: SchemeReconcilation,
  },
  { name: COMMON_APP_ROUTE_NAME.DeliveryLocation, component: DeliveryLocation },
  { name: COMMON_APP_ROUTE_NAME.CNDNSummary, component: CNDNSummary },
  { name: COMMON_APP_ROUTE_NAME.ChequeInventory, component: ChequeInventory },
  {
    name: COMMON_APP_ROUTE_NAME.ClosingConfirmation,
    component: ClosingConfirmation,
  },
  { name: COMMON_APP_ROUTE_NAME.DNStatement194R, component: DNStatement194R },
  { name: COMMON_APP_ROUTE_NAME.PendingCN, component: PendingCN },
  { name: COMMON_APP_ROUTE_NAME.ValueTokenCN, component: ValueTokenCN },
  { name: COMMON_APP_ROUTE_NAME.SchemeDocs, component: SchemeDocs },
  { name: COMMON_APP_ROUTE_NAME.DepotStockList, component: DepotStockList },
  {
    name: COMMON_APP_ROUTE_NAME.AccountReconciliation,
    component: AccountReconciliation,
  },
  { name: COMMON_APP_ROUTE_NAME.CreditStatus, component: CreditStatus },
  { name: COMMON_APP_ROUTE_NAME.SalesTeamList, component: SalesTeamList },
  {
    name: COMMON_APP_ROUTE_NAME.SchemeReconciliation,
    component: SchemeReconciliation,
  },
  {
    name: COMMON_APP_ROUTE_NAME.GrossMarginReconciliation,
    component: GrossMarginReconciliation,
  },
  { name: COMMON_APP_ROUTE_NAME.BillingInfo, component: BillingInfo },
  { name: COMMON_APP_ROUTE_NAME.BillingDetails, component: BillingDetails },
  {
    name: COMMON_APP_ROUTE_NAME.InvoiceConfiguration,
    component: InvoiceConfiguration,
  },
  {
    name: COMMON_APP_ROUTE_NAME.PainterLiftingCofirmationScheme,
    component: PainterLiftingCofirmationScheme,
  },
  {
    name: COMMON_APP_ROUTE_NAME.TrialCouponsCN,
    component: TrialCouponsCN,
  },
  {
    name: COMMON_APP_ROUTE_NAME.SakshamDiscount,
    component: SakshamDiscount,
  },
  {
    name: COMMON_APP_ROUTE_NAME.CCDistDiscount,
    component: CCDistDiscount,
  },
  {
    name: COMMON_APP_ROUTE_NAME.SakshamOrderDashboardLvl1,
    component: SakshamOrderDashboardLvl1,
  },
  {
    name: COMMON_APP_ROUTE_NAME.SakshamInvoiceHistory,
    component: SakshamInvoiceHistory,
  },
  {
    name: COMMON_APP_ROUTE_NAME.SakshamRetailerStock,
    component: SakshamRetailerStock,
  },
  {
    name: COMMON_APP_ROUTE_NAME.CCDistDespatchHistory,
    component: CCDistDespatchHistory,
  },
  {
    name: COMMON_APP_ROUTE_NAME.ScanTrialCoupons,
    component: ScanTrialCoupons,
  },
  {
    name: COMMON_APP_ROUTE_NAME.MasterPainters,
    component: MasterPainters,
  },
  {
    name: COMMON_APP_ROUTE_NAME.CCDistOrderList,
    component: CCDistOrderList,
  },
  {
    name: COMMON_APP_ROUTE_NAME.ScratchAndWin,
    component: ScratchAndWin,
  },
  {
    name: COMMON_APP_ROUTE_NAME.ScratchAndWinHistory,
    component: ScratchAndWinHistory,
  },
  {
    name: COMMON_APP_ROUTE_NAME.EValueCN,
    component: EValueCN,
  },
  {
    name: COMMON_APP_ROUTE_NAME.EValPendingCNList,
    component: EValPendingCNList,
  },
  {
    name: COMMON_APP_ROUTE_NAME.TokenEncashment,
    component: TokenEncashment,
  },
  {
    name: COMMON_APP_ROUTE_NAME.CCDistMapping,
    component: CCDistMapping,
  },
  {
    name: COMMON_APP_ROUTE_NAME.CCDistOrderApproval,
    component: CCDistOrderApproval,
  },
  {
    name: COMMON_APP_ROUTE_NAME.CCDistCreateDespatch,
    component: CCDistDespatch,
  },
  {
    name: COMMON_APP_ROUTE_NAME.SakshamUnservicedOrderRetailers,
    component: SakshamUnservicedOrderRetailers,
  },
  {
    name: COMMON_APP_ROUTE_NAME.SakshamInvoices,
    component: SakshamInvoices,
  },
  {
    name: COMMON_APP_ROUTE_NAME.SubDealerKyc,
    component: SubDealerKyc,
  },
  {
    name: COMMON_APP_ROUTE_NAME.SakshamOrderApproval,
    component: SakshamOrderApproval,
  },
  {
    name: COMMON_APP_ROUTE_NAME.SakshamOrderHistory,
    component: SakshamOrderHistory,
  },
  {
    name: COMMON_APP_ROUTE_NAME.ContractorApproval,
    component: ContractorApproval,
  },
  {
    name: COMMON_APP_ROUTE_NAME.QuotationLogList,
    component: QuotationLogList,
  },
  {
    name: COMMON_APP_ROUTE_NAME.ColorMixerFormulaAndQuote,
    component: ColorMixerFormulaAndQuote,
  },
  {
    name: COMMON_APP_ROUTE_NAME.ProspectSiteList,
    component: ProspectSiteList,
  },
  {
    name: COMMON_APP_ROUTE_NAME.CBTintConfig,
    component: CBTintConfig,
  },
  {
    name: COMMON_APP_ROUTE_NAME.MultiUserList,
    component: MultiUserList,
  },
  {
    name: COMMON_APP_ROUTE_NAME.IdeaLeadsList,
    component: IdeaLeadsList,
  },

  {
    name: COMMON_APP_ROUTE_NAME.Sellout,
    component: Sellout,
  },
  {
    name: COMMON_APP_ROUTE_NAME.ShopMeet,
    component: ShopMeet,
  },
  {
    name: COMMON_APP_ROUTE_NAME.ContractorTerm,
    component: ContractorTerm,
  },
  {
    name: COMMON_APP_ROUTE_NAME.UrbanOrder,
    component: UrbanOrder,
  },
  {
    name: COMMON_APP_ROUTE_NAME.SiteSamplingList,
    component: SiteSamplingList,
  },
  {
    name: COMMON_APP_ROUTE_NAME.SiteSamplingDetails,
    component: SiteSamplingDetails,
  },
  {
    name: COMMON_APP_ROUTE_NAME.PendingCNList,
    component: PendingCNList,
  },
  {
    name: COMMON_APP_ROUTE_NAME.MyProfile,
    component: MyProfile,
  },
  {
    name: COMMON_APP_ROUTE_NAME.SakshamOrderList,
    component: SakshamOrderList,
  },
  {
    name: COMMON_APP_ROUTE_NAME.SakshamStockReceipt,
    component: SakshamStockReceipt,
  },
  {
    name: COMMON_APP_ROUTE_NAME.TripDashboard,
    component: TMSDashboard,
  },
  {
    name: COMMON_APP_ROUTE_NAME.ValueTokenEncasement,
    component: ValueTokenEncasement,
  },
  {
    name: COMMON_APP_ROUTE_NAME.InfluencerSiteApproval,
    component: InfluencerSiteApproval,
  },
  {
    name: COMMON_APP_ROUTE_NAME.InfluencerSiteMRApproval,
    component: InfluencerSiteMRApproval,
  },
  {
    name: COMMON_APP_ROUTE_NAME.SiteMaterialApproval,
    component: SiteMaterialApproval,
  },
  {
    name: COMMON_APP_ROUTE_NAME.UrbanSiteApproval,
    component: UrbanSiteApproval,
  },
  {
    name: COMMON_APP_ROUTE_NAME.XpLeadDashboard,
    component: LeadDashboard,
  },
  {
    name: COMMON_APP_ROUTE_NAME.PrimarySales,
    component: PrimarySales,
  },
  {
    name: COMMON_APP_ROUTE_NAME.RedeemReward,
    component: RedeemReward,
  },
  {
    name: COMMON_APP_ROUTE_NAME.RewardHistory,
    component: RewardHistory,
  },
  {
    name: COMMON_APP_ROUTE_NAME.DealerFeedback,
    component: FeedbackComponent,
  },
  {
    name: COMMON_APP_ROUTE_NAME.DealerFeedbackList,
    component: FeedbackList,
  },
  {
    name: COMMON_APP_ROUTE_NAME.IdeaApproval,
    component: IdeaApproval,
  },
  {
    name: COMMON_APP_ROUTE_NAME.FlexMonitoring,
    component: FlexMonitoring,
  },
  {
    name: COMMON_APP_ROUTE_NAME.PainterLiftingActivation,
    component: PainterLiftingActivation,
  },
  {
    name: COMMON_APP_ROUTE_NAME.PrimaryLinkedSecondary,
    component: PrimaryLinkedSecondary,
  },
];
