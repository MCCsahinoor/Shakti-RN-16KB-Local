import { I_ROUTE_DATA } from './AllNavigation.interface';
import { COMMON_APP_ROUTE_NAME } from './CommonAppRoutes';
import WebViewScreen from '../screen/WebViewScreen/WebViewScreen';
import BookingWiseCN85 from '../screen/ColorBank/CN85/BookingWiseCN85';
import RetailerList from '../screen/RetailerList/RetailerList';
import AddComplaint from '../screen/ColorBank/Complaint/AddComplaint';
import TrackComplaint from '../screen/ColorBank/Complaint/TrackComplaint';
import ComplaintDetails from '../screen/ColorBank/Complaint/ComplaintDetails';
import StatusDetailsScreen from '../screen/AccounrStatusDetails/StatusDetails';
import BrandList from '../screen/Sales/Price List/BrandList';
import ProductList from '../screen/Sales/Price List/ProductList';
import ShadeList from '../screen/Sales/Price List/ShadeList';
import SKUList from '../screen/Sales/Price List/SKUList';
import ChangePassword from '../screen/ChangePassword/ChangePassword';
import CommonDashboardDetailsPage from '../screen/DashboardDetails/CommonDashboardDetailsPage';
import OrdersThroughAppDetails from '../screen/OrdersThroughAppDetails/OrdersThroughAppDetails';
import OutStandingDetails from '../screen/OutStandingDetails/OutStandingDetails';
import DeliveryLocationInsert from '../screen/AccountsWithBerger/DeliveryLocation/DeliveryLocationInsert';
import DeliveryLocationDetails from '../screen/AccountsWithBerger/DeliveryLocation/DeliveryLocationDetails';
import FaqPage from '../screen/Faq/Faq';
import InventorySiteList from '../screen/AccountsWithBerger/ChequeInventory/InventorySiteList';
import QRScanner from '../components/InAppQRScanner';
import InventoryChequeList from '../screen/AccountsWithBerger/ChequeInventory/InventoryChequeList';
import ClosingConfirmationHistory from '../screen/AccountsWithBerger/ClosingConfirmation/ClosingConfirmationHistory';
import ClosingCofirmationBillToDetails from '../screen/AccountsWithBerger/ClosingConfirmation/ClosingCofirmationBillToDetails';
import ValueTokenEncasement from '../screen/ValueTokenEncashment/ValueTokenEncashment';
import ValueTokenCNDetails from '../screen/ValueToken/ValueTokenCN/ValueTokenCNDetails';
import PaymentDueDetails from '../screen/PaymentDueDetails/PaymentDueDetails';
import SalesDetailsTeamList from '../screen/Sales/SalesTeam/SalesTeamDetails';
import DepotStockBrandList from '../screen/Sales/DepotStock/DepotStockBrandList';
import DepotStockSkuList from '../screen/Sales/DepotStock/DepotStockSkuList';
import DepotStockProductList from '../screen/Sales/DepotStock/DepotStockProductList';
import DepotStockShadeList from '../screen/Sales/DepotStock/DepotStockShadeList';
import BillingDetails from '../screen/SakshamCCDistributor/BillingInfo/BillingDetails';
import ExecutiveAttendanceApproval from '../screen/ExecutiveAttendanceApproval/ExecutiveAttendanceApproval';
import DisplayContent from '../screen/Schemes/DisplayScheme/DisplayContent/DisplayContent';
import SakshamOrderDashboardLvl2 from '../screen/SakshamCCDistributor/SakshamOrderDashboard/SakshamOrderDashboardLvl2';
import SakshamOrderDashboardLvl3 from '../screen/SakshamCCDistributor/SakshamOrderDashboard/SakshamOrderDashboardLvl3';
import SakshamOrderDashboardLvl3Invoices from '../screen/SakshamCCDistributor/SakshamOrderDashboard/SakshamOrderDashboardLvl3Invoices';
import SakshamInvoiceHistoryDetails from '../screen/SakshamCCDistributor/SakshamInvoiceHistory/SakshamInvoiceHistoryDetails';
import SakshamRetailerStockDetails from '../screen/SakshamCCDistributor/SakshamRetailerStck/SakshamRetailerStockDetails';
import CCDistDespatchHistoryDetails from '../screen/SakshamCCDistributor/CCDistDespatchHistory/CCDistDespatchHistoryDetails';
import EliteCircleForGold from '../screen/EliteCircleCorner/EliteCircleForGold';
import CCDistOrderCategoryList from '../screen/SakshamCCDistributor/CCDistOrderEntry/CCDistOrderCategoryList';
import CCDistOrderBrandList from '../screen/SakshamCCDistributor/CCDistOrderEntry/CCDistOrderBrandList';
import CCDistOrderProductList from '../screen/SakshamCCDistributor/CCDistOrderEntry/CCDistOrderProductList';
import CCDistOrderSkuList from '../screen/SakshamCCDistributor/CCDistOrderEntry/CCDistOrderSkuList';
import ValueTokenDenomination from '../screen/ValueTokenDenomination/ValueTokenDenomination';
import ValueTokenProductDetails from '../screen/ValueTokenDenomination/ValueTokenProductDetails';
import CreditStatusDetails from '../screen/Sales/CreditStatus/CreditStatusDetails';
import EsambandhProductList from '../screen/Utility/Products/ProductList';
import ProductsDetails from '../screen/Utility/Products/ProductsDetails';
import PainterLiftingCofirmationPainter from '../screen/Schemes/PainterLiftingConfirmation/PainterLiftingCofirmationPainter';
import PainterLiftingCofirmationProduct from '../screen/Schemes/PainterLiftingConfirmation/PainterLiftingCofirmationProduct';
import PainterLiftingConfirmationToken from '../screen/Schemes/PainterLiftingConfirmation/PainterLiftingConfirmationToken';
import TrialCouponsCNDetails from '../screen/TrialCoupons/TrialCouponsCN/TrialCouponsCNDetails';
import CCDistMappingEntry from '../screen/SakshamCCDistributor/CCDistMapping/CCDistMappingEntry';
import CCDistOrderApprovalDetails from '../screen/SakshamCCDistributor/CCDistOrderApproval/CCDistOrderApprovalDetails';
import CCDistOrderApproveReject from '../screen/SakshamCCDistributor/CCDistOrderApproval/CCDistOrderApproveReject';
import CCDistDespatchDetails from '../screen/SakshamCCDistributor/CCDistCreateDespatch/CCDistDespatchDetails';
import SakshamUnservicedOrderDetails from '../screen/SakshamCCDistributor/SakshamUnservicedOrder/SakshamUnservicedOrderDetails';
import SakshamUnservicedOrderList from '../screen/SakshamCCDistributor/SakshamUnservicedOrder/SakshamUnservicedOrderList';
import SakshamInvoiceDetails from '../screen/SakshamCCDistributor/SakshamCreateInvoice/SakshamInvoiceDetails';
import SakshamInvoiceCategories from '../screen/SakshamCCDistributor/SakshamCreateInvoice/SakshamInvoiceCategories';
import SakshamInvoiceBrands from '../screen/SakshamCCDistributor/SakshamCreateInvoice/SakshamInvoiceBrands';
import SakshamInvoiceProducts from '../screen/SakshamCCDistributor/SakshamCreateInvoice/SakshamInvoiceProducts';
import SakshamInvoiceShades from '../screen/SakshamCCDistributor/SakshamCreateInvoice/SakshamInvoiceShades';
import SakshamInvoiceEntry from '../screen/SakshamCCDistributor/SakshamCreateInvoice/SakshamInvoiceEntry';
import SakshamUnservicedInvoiceEntry from '../screen/SakshamCCDistributor/SakshamCreateInvoice/SakshamUnservicedInvoiceEntry';
import PrimarySales from '../screen/PrimarySalesDetails/PrimarySales';
import PrimarySalesProducts from '../screen/PrimarySalesDetails/PrimarySalesProducts';
import PrimarySalesInvoice from '../screen/PrimarySalesDetails/PrimarySalesInvoice';
import LYPoint from '../screen/Painter/MasterPainters/InnerPages/lyPoint';
import TYPoint from '../screen/Painter/MasterPainters/tyPoint';
import ToolPurchased from '../screen/Painter/MasterPainters/toolsPurchased';
import GiftDeliveryAddress from '../screen/GiftDeliveryAddress/GiftDeliveryAddress';
import SakshamOrderApprovalDetails from '../screen/SakshamCCDistributor/SakshamOrderApproval/SakshamOrderApprovalDetails';
import SakshamOrderApproveReject from '../screen/SakshamCCDistributor/SakshamOrderApproval/SakshamOrderApproveReject';
import SakshamOrderHistoryDetails from '../screen/SakshamCCDistributor/SakshamOrderHistory/SakshamOrderHistoryDetails';
import EValueCNDetails from '../screen/E-Val/E-Value_CN/EValueCNDetails';
import KycStatus from '../screen/Miscellaneous/SubDealerKyc/KycStatus';
import ColorMixerQuotationDetails from '../screen/CBTintMaster/QuotationLog/ColorMixerQuotationDetails';
import ColorMixerFormulaAndQuoteDetails from '../screen/CBTintMaster/ColorMixer/FormulaAndQuoteDetails';
import AddMultiUser from '../screen/Miscellaneous/MultiUser/AddMultiuser';
import ProspectSiteDetails from '../screen/ProspectSite/prospectiveSiteDetails';
import IdeaLeadMRList from '../screen/Miscellaneous/IdeaLeads/IdeaLeadMRList';
import MRApprovalDetails from '../screen/Miscellaneous/IdeaLeads/MRApprovalDetails';
import UrbanOrderDetails from '../screen/Miscellaneous/UrbanOrder/UrbanOrderDetails';
import SiteSamplingDetails from '../screen/Miscellaneous/SiteSampling/SiteSamplingDetails';
import ShopMeetDetails from '../screen/Miscellaneous/ShopMeet/ShopMeetDetails';
import SellOutDetails from '../screen/Miscellaneous/SellOut/sellDetails';
import Products from '../screen/Utility/Products/Products';
// import PositionRegistrationWithMap from '../screen/PositionRegistrationWithMap/PositionRegistrationWithMap';
import PainterLinkedIdea from '../screen/Painter/MasterPainters/PainterLinkedIdea';
import PainterAccessoriesList from '../screen/Painter/MasterPainters/PainterAccessoriesList';
import PainterSellOutGift from '../screen/Painter/MasterPainters/PainterSellOutGift';
import SiteMaterialApproval from '../screen/SiteMaterialApproval/SiteMaterialApproval';
import PaletteSharedList from '../screen/Painter/MasterPainters/InnerPages/PaletteSharedList';
import PainterSelloutPayment from '../screen/Painter/MasterPainters/PainterSelloutPayment(DBT)';
import Message from '../screen/Message/Message';
import SakshamStockReceiptDetails from '../screen/SakshamCCDistributor/SakshamStockReceipt/SakshamStockReceiptDetails';
import InfluencerSiteMRDetails from '../screen/Miscellaneous/InfluencerSiteMRApproval/InfluencerSiteMRDetails';
import InfluencerSiteMRList from '../screen/Miscellaneous/InfluencerSiteMRApproval/InfluencerSiteMRList';
import CashWsDashboard from '../screen/CashWS/CashWsDashboard/CashWsDashboard';
import CashWsOrderApproval from '../screen/CashWS/CashWsOrderApproval/CashWsOrderApproval';
import CashWsSubDealerKYC from '../screen/CashWS/CashWsSubDealerKYC/CashWsSubDealerKYC';
import TMSDashboard from '../screen/TMS/TMSDashboard/TMSDashboard';
// import TmsMmiBooking from '../screen/TMS/TMSTripBooking/TmsMmiBooking';
import CashWsOrderApprovalDetails from '../screen/CashWS/CashWsOrderApproval/CashWsOrderApprovalDetails';
import XpLeadQuotANDOrderList from '../screen/XpLead/XpLeadList/XpLeadQuotANDOrderList';
import XpOrderDtlList from '../screen/XpLead/XpLeadList/XpOrderDtlList';
import XpLeadList from '../screen/XpLead/XpLeadList/XpLeadList';
import XpLeadEntry from '../screen/XpLead/XpLeadEntry/XpLeadEntry';
import InvoiceItemDetails from '../screen/DashboardDetails/InvoiceItemDetails';
import CartDetails from '../screen/LoyaltyReward/CartDetails/CartDetails';
import FeedbackComponent from '../screen/DealerFeedback/FeedbackComponent';
import FeedbackList from '../screen/DealerFeedback/FeedbackList';
import SubmissionSuccess from '../screen/DealerFeedback/SubmissionSuccess';
import FlexMonitoring from '../screen/Schemes/FlexMonitoring/FlexMonitoring';
import FlexMonitoringDtls from '../screen/Schemes/FlexMonitoring/FlexMonitoringDtls';
import PainterLiftingActivation from '../screen/PainterliftingActivation/PainterliftingActivation';
import ProductWiseLifting from '../screen/PainterliftingActivation/ProductWiseLifting';
import PrimaryLinkedSecondary from '../screen/PrimaryLinkedSecondary/PrimaryLinkedSecondary';
import LinkedHistory from '../screen/PrimaryLinkedSecondary/linkedHistory';


export const MAIN_ROUTES: I_ROUTE_DATA[] = [
  {
    name: COMMON_APP_ROUTE_NAME.WebViewScreen,
    component: WebViewScreen,
  },
  {
    name: COMMON_APP_ROUTE_NAME.BookingWiseCN85,
    component: BookingWiseCN85,
  },
  {
    name: COMMON_APP_ROUTE_NAME.RetailerList,
    component: RetailerList,
  },
  {
    name: COMMON_APP_ROUTE_NAME.AddComplaint,
    component: AddComplaint,
  },
  {
    name: COMMON_APP_ROUTE_NAME.EsambandhProductList,
    component: EsambandhProductList,
  },
  {
    name: COMMON_APP_ROUTE_NAME.ProductsDetails,
    component: ProductsDetails,
  },
  {
    name: COMMON_APP_ROUTE_NAME.TrackComplaint,
    component: TrackComplaint,
  },
  {
    name: COMMON_APP_ROUTE_NAME.ComplaintDetails,
    component: ComplaintDetails,
  },
  {
    name: COMMON_APP_ROUTE_NAME.StatusDetails,
    component: StatusDetailsScreen,
  },
  {
    name: COMMON_APP_ROUTE_NAME.BrandList,
    component: BrandList,
  },
  {
    name: COMMON_APP_ROUTE_NAME.ProductList,
    component: ProductList,
  },
  {
    name: COMMON_APP_ROUTE_NAME.ShadeList,
    component: ShadeList,
  },
  {
    name: COMMON_APP_ROUTE_NAME.SKUList,
    component: SKUList,
  },
  {
    name: COMMON_APP_ROUTE_NAME.ChangePassword,
    component: ChangePassword,
  },
  {
    name: COMMON_APP_ROUTE_NAME.CommonDashboardDetailsPage,
    component: CommonDashboardDetailsPage,
  },
  {
    name: COMMON_APP_ROUTE_NAME.OrdersThroughAppDetails,
    component: OrdersThroughAppDetails,
  },
  {
    name: COMMON_APP_ROUTE_NAME.OutStandingDetails,
    component: OutStandingDetails,
  },
  {
    name: COMMON_APP_ROUTE_NAME.DeliveryLocationInsert,
    component: DeliveryLocationInsert,
  },
  {
    name: COMMON_APP_ROUTE_NAME.DeliveryLocationDetails,
    component: DeliveryLocationDetails,
  },
  {
    name: COMMON_APP_ROUTE_NAME.FaqPage,
    component: FaqPage,
  },
  {
    name: COMMON_APP_ROUTE_NAME.InventorySiteList,
    component: InventorySiteList,
  },
  {
    name: COMMON_APP_ROUTE_NAME.QRScanner,
    component: QRScanner,
  },
  {
    name: COMMON_APP_ROUTE_NAME.InventoryChequeList,
    component: InventoryChequeList,
  },
  {
    name: COMMON_APP_ROUTE_NAME.ClosingConfirmationHistory,
    component: ClosingConfirmationHistory,
  },
  {
    name: COMMON_APP_ROUTE_NAME.ClosingCofirmationBillToDetails,
    component: ClosingCofirmationBillToDetails,
  },

  {
    name: COMMON_APP_ROUTE_NAME.DepotStockBrandList,
    component: DepotStockBrandList,
  },
  {
    name: COMMON_APP_ROUTE_NAME.DepotStockSkuList,
    component: DepotStockSkuList,
  },
  {
    name: COMMON_APP_ROUTE_NAME.DepotStockProductList,
    component: DepotStockProductList,
  },
  {
    name: COMMON_APP_ROUTE_NAME.DepotStockShadeList,
    component: DepotStockShadeList,
  },
  {
    name: COMMON_APP_ROUTE_NAME.ValueTokenEncasement,
    component: ValueTokenEncasement,
  },
  {
    name: COMMON_APP_ROUTE_NAME.ValueTokenCNDetails,
    component: ValueTokenCNDetails,
  },
  {
    name: COMMON_APP_ROUTE_NAME.PaymentDueDetails,
    component: PaymentDueDetails,
  },
  {
    name: COMMON_APP_ROUTE_NAME.DisplayContent,
    component: DisplayContent,
  },
  {
    name: COMMON_APP_ROUTE_NAME.SalesDetailsTeamList,
    component: SalesDetailsTeamList,
  },
  {
    name: COMMON_APP_ROUTE_NAME.CreditStatusDetails,
    component: CreditStatusDetails,
  },
  {
    name: COMMON_APP_ROUTE_NAME.ExecutiveAttendanceApproval,
    component: ExecutiveAttendanceApproval,
  },
  {
    name: COMMON_APP_ROUTE_NAME.BillingDetails,
    component: BillingDetails,
  },
  {
    name: COMMON_APP_ROUTE_NAME.SakshamOrderDashboardLvl2,
    component: SakshamOrderDashboardLvl2,
  },
  {
    name: COMMON_APP_ROUTE_NAME.SakshamOrderDashboardLvl3,
    component: SakshamOrderDashboardLvl3,
  },
  {
    name: COMMON_APP_ROUTE_NAME.SakshamOrderDashboardLvl3Invoices,
    component: SakshamOrderDashboardLvl3Invoices,
  },
  {
    name: COMMON_APP_ROUTE_NAME.SakshamInvoiceHistoryDetails,
    component: SakshamInvoiceHistoryDetails,
  },
  {
    name: COMMON_APP_ROUTE_NAME.SakshamRetailerStockDetails,
    component: SakshamRetailerStockDetails,
  },
  {
    name: COMMON_APP_ROUTE_NAME.CCDistDespatchHistoryDetails,
    component: CCDistDespatchHistoryDetails,
  },
  {
    name: COMMON_APP_ROUTE_NAME.EliteCircleForGold,
    component: EliteCircleForGold,
  },
  {
    name: COMMON_APP_ROUTE_NAME.ValueTokenDenomination,
    component: ValueTokenDenomination,
  },
  {
    name: COMMON_APP_ROUTE_NAME.ValueTokenProductDetails,
    component: ValueTokenProductDetails,
  },
  {
    name: COMMON_APP_ROUTE_NAME.PainterLiftingCofirmationPainter,
    component: PainterLiftingCofirmationPainter,
  },
  {
    name: COMMON_APP_ROUTE_NAME.PainterLiftingCofirmationProduct,
    component: PainterLiftingCofirmationProduct,
  },
  {
    name: COMMON_APP_ROUTE_NAME.PainterLiftingConfirmationToken,
    component: PainterLiftingConfirmationToken,
  },
  {
    name: COMMON_APP_ROUTE_NAME.TrialCouponsCNDetails,
    component: TrialCouponsCNDetails,
  },
  {
    name: COMMON_APP_ROUTE_NAME.PrimarySales,
    component: PrimarySales,
  },
  {
    name: COMMON_APP_ROUTE_NAME.PrimarySalesProducts,
    component: PrimarySalesProducts,
  },
  {
    name: COMMON_APP_ROUTE_NAME.PrimarySalesInvoice,
    component: PrimarySalesInvoice,
  },
  {
    name: COMMON_APP_ROUTE_NAME.CCDistOrderCategoryList,
    component: CCDistOrderCategoryList,
  },
  {
    name: COMMON_APP_ROUTE_NAME.CCDistOrderBrandList,
    component: CCDistOrderBrandList,
  },
  {
    name: COMMON_APP_ROUTE_NAME.CCDistOrderProductList,
    component: CCDistOrderProductList,
  },
  {
    name: COMMON_APP_ROUTE_NAME.CCDistOrderSkuList,
    component: CCDistOrderSkuList,
  },
  {
    name: COMMON_APP_ROUTE_NAME.CCDistMappingEntry,
    component: CCDistMappingEntry,
  },
  {
    name: COMMON_APP_ROUTE_NAME.CCDistOrderApprovalDetails,
    component: CCDistOrderApprovalDetails,
  },
  {
    name: COMMON_APP_ROUTE_NAME.CCDistOrderApproveReject,
    component: CCDistOrderApproveReject,
  },
  {
    name: COMMON_APP_ROUTE_NAME.CCDistDespatchDetails,
    component: CCDistDespatchDetails,
  },
  {
    name: COMMON_APP_ROUTE_NAME.SakshamUnservicedOrderList,
    component: SakshamUnservicedOrderList,
  },
  {
    name: COMMON_APP_ROUTE_NAME.SakshamUnservicedOrderDetails,
    component: SakshamUnservicedOrderDetails,
  },
  {
    name: COMMON_APP_ROUTE_NAME.SakshamInvoiceDetails,
    component: SakshamInvoiceDetails,
  },
  {
    name: COMMON_APP_ROUTE_NAME.SakshamInvoiceCategories,
    component: SakshamInvoiceCategories,
  },
  {
    name: COMMON_APP_ROUTE_NAME.SakshamInvoiceBrands,
    component: SakshamInvoiceBrands,
  },
  {
    name: COMMON_APP_ROUTE_NAME.SakshamInvoiceProducts,
    component: SakshamInvoiceProducts,
  },
  {
    name: COMMON_APP_ROUTE_NAME.SakshamInvoiceShades,
    component: SakshamInvoiceShades,
  },
  {
    name: COMMON_APP_ROUTE_NAME.SakshamInvoiceEntry,
    component: SakshamInvoiceEntry,
  },
  {
    name: COMMON_APP_ROUTE_NAME.SakshamUnservicedInvoiceEntry,
    component: SakshamUnservicedInvoiceEntry,
  },
  {
    name: COMMON_APP_ROUTE_NAME.LYPoint,
    component: LYPoint,
  },
  {
    name: COMMON_APP_ROUTE_NAME.TYPoint,
    component: TYPoint,
  },
  {
    name: COMMON_APP_ROUTE_NAME.ToolPurchased,
    component: ToolPurchased,
  },
  {
    name: COMMON_APP_ROUTE_NAME.GiftDeliveryAddress,
    component: GiftDeliveryAddress,
  },
  {
    name: COMMON_APP_ROUTE_NAME.SakshamOrderApprovalDetails,
    component: SakshamOrderApprovalDetails,
  },
  {
    name: COMMON_APP_ROUTE_NAME.SakshamOrderApproveReject,
    component: SakshamOrderApproveReject,
  },
  {
    name: COMMON_APP_ROUTE_NAME.SakshamOrderHistoryDetails,
    component: SakshamOrderHistoryDetails,
  },
  {
    name: COMMON_APP_ROUTE_NAME.EValueCNDetails,
    component: EValueCNDetails,
  },
  {
    name: COMMON_APP_ROUTE_NAME.KycStatus,
    component: KycStatus,
  },
  {
    name: COMMON_APP_ROUTE_NAME.ColorMixerQuotationDetails,
    component: ColorMixerQuotationDetails,
  },
  {
    name: COMMON_APP_ROUTE_NAME.ProspectSiteDetails,
    component: ProspectSiteDetails,
  },
  {
    name: COMMON_APP_ROUTE_NAME.AddMultiUser,
    component: AddMultiUser,
  },
  {
    name: COMMON_APP_ROUTE_NAME.ColorMixerFormulaAndQuoteDetails,
    component: ColorMixerFormulaAndQuoteDetails,
  },
  {
    name: COMMON_APP_ROUTE_NAME.IdeaLeadMRList,
    component: IdeaLeadMRList,
  },
  {
    name: COMMON_APP_ROUTE_NAME.MRApprovalDetails,
    component: MRApprovalDetails,
  },
  {
    name: COMMON_APP_ROUTE_NAME.ShopMeetDetails,
    component: ShopMeetDetails,
  },
  {
    name: COMMON_APP_ROUTE_NAME.UrbanOrderDetails,
    component: UrbanOrderDetails,
  },
  {
    name: COMMON_APP_ROUTE_NAME.SiteSamplingDetails,
    component: SiteSamplingDetails,
  },

  {
    name: COMMON_APP_ROUTE_NAME.SellOutDetails,
    component: SellOutDetails,
  },
  {
    name: COMMON_APP_ROUTE_NAME.Products,
    component: Products,
  },
  // {
  //   name: COMMON_APP_ROUTE_NAME.PositionRegistrationWithMap,
  //   component: PositionRegistrationWithMap,
  // },
  {
    name: COMMON_APP_ROUTE_NAME.PainterLinkedIdea,
    component: PainterLinkedIdea,
  },
  {
    name: COMMON_APP_ROUTE_NAME.PainterAccessoriesList,
    component: PainterAccessoriesList,
  },
  {
    name: COMMON_APP_ROUTE_NAME.PainterSelloutGift,
    component: PainterSellOutGift,
  },
  {
    name: COMMON_APP_ROUTE_NAME.SiteMaterialApproval,
    component: SiteMaterialApproval,
  },
  {
    name: COMMON_APP_ROUTE_NAME.PaletteSharedList,
    component: PaletteSharedList,
  },
  {
    name: COMMON_APP_ROUTE_NAME.PainterSelloutPayment,
    component: PainterSelloutPayment,
  },
  {
    name: COMMON_APP_ROUTE_NAME.Message,
    component: Message,
  },
  {
    name: COMMON_APP_ROUTE_NAME.SakshamStockReceiptDetails,
    component: SakshamStockReceiptDetails,
  },
  {
    name: COMMON_APP_ROUTE_NAME.InfluencerSiteMRList,
    component: InfluencerSiteMRList,
  },
  {
    name: COMMON_APP_ROUTE_NAME.InfluencerSiteMRDetails,
    component: InfluencerSiteMRDetails,
  },
  {
    name: COMMON_APP_ROUTE_NAME.CashWSDashboard,
    component: CashWsDashboard,
  },
  {
    name: COMMON_APP_ROUTE_NAME.CashWsSubDealerKYC,
    component: CashWsSubDealerKYC,
  },
  {
    name: COMMON_APP_ROUTE_NAME.CashWsOrderApproval,
    component: CashWsOrderApproval,
  },
  {
    name: COMMON_APP_ROUTE_NAME.TripDashboard,
    component: TMSDashboard,
  },
  // {
  //   name: COMMON_APP_ROUTE_NAME.TripBooking,
  //   component: TmsMmiBooking,
  // },
  {
    name: COMMON_APP_ROUTE_NAME.CashWsOrderApprovalDetails,
    component: CashWsOrderApprovalDetails,
  },
  {
    name: COMMON_APP_ROUTE_NAME.XpLeadQuotANDOrderList,
    component: XpLeadQuotANDOrderList,
  },
  {
    name: COMMON_APP_ROUTE_NAME.XpOrderDtlList,
    component: XpOrderDtlList,
  },
  {
    name: COMMON_APP_ROUTE_NAME.XpLeadList,
    component: XpLeadList,
  },
  {
    name: COMMON_APP_ROUTE_NAME.XpLeadEntry,
    component: XpLeadEntry,
  },
  {
    name: COMMON_APP_ROUTE_NAME.InvoiceItemDetails,
    component: InvoiceItemDetails,
  },
  {
    name: COMMON_APP_ROUTE_NAME.CartDetails,
    component: CartDetails,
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
    name: COMMON_APP_ROUTE_NAME.DealerFeedbackSubmissionSuccess,
    component: SubmissionSuccess,
  },
  // {
  //   name: COMMON_APP_ROUTE_NAME.FlexMonitoring,
  //   component: FlexMonitoring,
  // },
  {
    name: COMMON_APP_ROUTE_NAME.FlexMonitoringDtls,
    component: FlexMonitoringDtls,
  },
  {
    name: COMMON_APP_ROUTE_NAME.PainterLiftingActivation,
    component: PainterLiftingActivation,
  },
  {
    name: COMMON_APP_ROUTE_NAME.ProductWiseLifting,
    component: ProductWiseLifting,
  },
  {
    name: COMMON_APP_ROUTE_NAME.PrimaryLinkedSecondary,
    component: PrimaryLinkedSecondary,
  },
  {
    name: COMMON_APP_ROUTE_NAME.LinkedHistory,
    component: LinkedHistory,
  },
];
