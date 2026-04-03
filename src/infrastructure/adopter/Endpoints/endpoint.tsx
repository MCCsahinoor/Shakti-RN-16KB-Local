import { ALL_ASMX } from './asmx';

export const ROUTE_PREFIX = {
  apiNoPrefix: 'API/',
  Login: 'Login/',
  Painter: 'Painter/',
  Esambandh: 'Esambandh/',
  DashBoard: 'DashBoard/',
  Dashboard: 'Dashboard/',
  Prospect: 'Prospect/',
  Billing: 'Billing/',
  ClosingConfirmation: 'ClosingConfirmation/',
  DealerRecon: 'DealerRecon/',
  CCDistributorOrdering: 'CCDistributorOrdering/',
  ColorMixer: 'ColorMixer/',
  SubDealer: 'SubDealer/',
  TripBooking: 'TripBooking/',
  wholesaler: 'wholesaler/',
  Miscellaneous: 'Miscellaneous/',
  LeadManagement: 'LeadManagement/',
  GiftCard: 'GiftCard/',
  ShaktiDealerFeedback: 'ShaktiDealerFeedback/',

};
export const AR_ENDPOINTS = {
  /* USER APPLICABLE MENU START */
  GetUserApplicableMenuShaktiAppV1:
    ALL_ASMX.webServiceRegistration + 'GetUserApplicableMenuShaktiAppV1',
  /* USER APPLICABLE MENU END */

  /* DISTRIBUTOR CN85 START */
  GetDistributorCN85Data: ALL_ASMX.webServiceCB + 'GetDistributorCN85Data',
  GetBookingWiseCN85Data: ALL_ASMX.webServiceCB + 'GetBookingWiseCN85Data',
  /* DISTRIBUTOR CN85 END */

  /* AMC START */
  GetFinYear: ALL_ASMX.webServiceCB + 'GetFinYear',
  GetBookingWiseAMCList: ALL_ASMX.webServiceCB + 'GetBookingWiseAMCList',
  UpdateDealerAMCConfirmation:
    ALL_ASMX.webServiceCB + 'UpdateDealerAMCConfirmation',
  /* AMC END */

  /* COMPLIANT START */
  GetCBMachineList: ALL_ASMX.webServiceCB + 'GetCBMachineList',
  GetComplaintOpenCallList: ALL_ASMX.webServiceCB + 'GetComplaintOpenCallList',
  GetCBMachineDetails: ALL_ASMX.webServiceCB + 'GetCBMachineDetails',
  InsertCBComplaint: ALL_ASMX.webServiceCB + 'InsertCBComplaint',
  GetComplaintOpenCallDetails:
    ALL_ASMX.webServiceCB + 'GetComplaintOpenCallDetails',
  GetComplaintCloseDetails: ALL_ASMX.webServiceCB + 'GetComplaintCloseDetails',
  InsertCBComplaintRating: ALL_ASMX.webServiceCB + 'InsertCBComplaintRating',
  /* COMPLIANT END */

  /* ACCOUNTS WITH BERGER START */
  GetAccountTypeList:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.DashBoard + 'GetLov',
  GetRetailerList:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.DashBoard + 'GetRetailerList',
  GetDashboardSOA:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.DashBoard + 'GetDashboardSOA',
  DownloadStatementOfAccountsReport:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.DashBoard +
    'DownloadStatementOfAccountsReport',
  GetDistributorApplicableDealerListVr1:
    ALL_ASMX.WebServiceTrx + 'GetDistributorApplicableDealerListVr1',
  GetSchemeReconcilation_Vr1:
    ALL_ASMX.WebServiceScheme + 'GetSchemeReconcilation_Vr1',
  GetDealerWiseBillToList:
    ALL_ASMX.WebServiceDealerDeliveryLocation + 'GetDealerWiseBillToList',
  GetAddressDetailsAgainstBillTo:
    ALL_ASMX.WebServiceDealerDeliveryLocation +
    'GetAddressDetailsAgainstBillTo',
  DeleteDealerDeliveryLocation:
    ALL_ASMX.WebServiceDealerDeliveryLocation + 'DeleteDealerDeliveryLocation',
  GetVirtualOrgList:
    ALL_ASMX.WebServiceDealerDeliveryLocation + 'GetVirtualOrgList',
  GetStateMasterList:
    ALL_ASMX.WebServiceDealerMasterCorrection + 'GetStateMasterList',
  InsertDealerDeliveryLocationAddressDetails_Vr1:
    ALL_ASMX.WebServiceDealerDeliveryLocation +
    'InsertDealerDeliveryLocationAddressDetails_Vr1',
  GetDashboardCNDNReport:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.DashBoard +
    'GetDashboardCNDNReportForShaktiNew',
  GetDlrList: ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.DashBoard + 'GetDlrList',
  GetSiteList:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.DashBoard + 'GetSiteList',
  GetChqList: ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.DashBoard + 'GetChqList',
  GetYearMonth:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.ClosingConfirmation +
    'GetYearMonth',
  GetBalVr1:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.ClosingConfirmation + 'GetBalVr1',
  InsertClosingConfirmation:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.ClosingConfirmation + 'Insert',
  GetSOA:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.ClosingConfirmation + 'GetSOA',
  GetHistory:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.ClosingConfirmation + 'GetHistory',
  GetBalListBillToLvl:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.ClosingConfirmation +
    'GetBalListBillToLvl',
  GetDNDetails: ALL_ASMX.WebServiceMiscellaneous + 'GetDNDetails',
  /* ACCOUNTS WITH BERGER END */

  /* VALUE TOKEN START */
  ValueTokenCNListVr1: ALL_ASMX.WebServiceValueToken + 'CNListVr1',
  ValueTokenCNDetails: ALL_ASMX.WebServiceValueToken + 'CNDetails',
  ValueTokenPendingCNListVr1:
    ALL_ASMX.WebServiceValueToken + 'PendingCNListVr1',
  /* VALUE TOKEN END */

  /* RECONCILIATION SUITE START */
  GetDealerReconRetailerList:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.DealerRecon + 'GetRetailerList',
  GetBillToAgainst:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.DealerRecon + 'GetBillToAgainst',
  GetDealerStatement:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.DealerRecon + 'GetDealerStatement',
  GetDealerGrossReconStatementdata:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.DealerRecon +
    'GetDealerGrossReconStatementdata',
  GetDealerGrossReconStatementPDF:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.DealerRecon +
    'GetDealerGrossReconStatementPDF',
  GetDealerSchemeReconStatementPDF:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.DealerRecon +
    'GetDealerSchemeReconStatementPDF',
  /* RECONCILIATION SUITE END */

  /* SAKSHAM APP START */
  OrderEntryBillingInfoValidate:
    ALL_ASMX.WebServiceRetailerOrderEntry + 'OrderEntryBillingInfoValidate',
  GetOrderEntryBillingInfoRetailerList:
    ALL_ASMX.WebServiceRetailerOrderEntry +
    'GetOrderEntryBillingInfoRetailerList',
  GetState: ALL_ASMX.WebServiceRetailerOrderEntry + 'GetState',
  GetOrderEntryBillingInfoDetail:
    ALL_ASMX.WebServiceRetailerOrderEntry + 'GetOrderEntryBillingInfoDetail',
  OrderEntryBillingInfoInsertUpdate:
    ALL_ASMX.WebServiceRetailerOrderEntry + 'OrderEntryBillingInfoInsertUpdate',
  DistConfigureInsertUpdate:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.CCDistributorOrdering +
    'DistConfigureInsertUpdate',
  DistConfigureGetDetails:
    ALL_ASMX.WebServiceRetailerOrderEntry + 'DistConfigureGetDatiles',
  OrderEntryDiscountValidate:
    ALL_ASMX.WebServiceRetailerOrderEntry + 'OrderEntryDiscountValidate',
  GetOrderEntryDiscountDetailt:
    ALL_ASMX.WebServiceRetailerOrderEntry + 'GetOrderEntryDiscountDetailt',
  OrderEntryDiscountInsertUpdate:
    ALL_ASMX.WebServiceRetailerOrderEntry + 'OrderEntryDiscountInsertUpdate',
  DashboardDistInvlvl1:
    ALL_ASMX.WebServiceRetailerOrderEntry + 'DashboardDistInvlvl1',
  DashboardDistInvlvl2:
    ALL_ASMX.WebServiceRetailerOrderEntry + 'DashboardDistInvlvl2',
  DashboardDistInvlvl3:
    ALL_ASMX.WebServiceRetailerOrderEntry + 'DashboardDistInvlvl3',
  GetInvoiceHistory:
    ALL_ASMX.WebServiceRetailerOrderEntry + 'GetInvoiceHistory',
  InvoiceGetDetail: ALL_ASMX.WebServiceRetailerOrderEntry + 'InvoiceGetDetail',
  GenerateInvoiceReportVr1:
    ALL_ASMX.WebServiceRetailerOrderEntry + 'GenerateInvoiceReportVr1',
  GetRetailerListVr1: ALL_ASMX.WebServiceStockEntry + 'GetRetailerListVr1',
  GetDetail: ALL_ASMX.WebServiceStockEntry + 'GetDetail',
  InvoiceUnservicedRetailers:
    ALL_ASMX.WebServiceRetailerOrderEntry + 'InvoiceUnservicedRetailers',
  OrderEntryInvoiceValidate:
    ALL_ASMX.WebServiceRetailerOrderEntry + 'OrderEntryInvoiceValidate',
  InvoiceUnservicedOrders:
    ALL_ASMX.WebServiceRetailerOrderEntry + 'InvoiceUnservicedOrders',
  SakshamInvoiceInsertUpdate:
    ALL_ASMX.WebServiceRetailerOrderEntry + 'InvoiceInsertUpdate',
  InvoiceUpdateNoService:
    ALL_ASMX.WebServiceRetailerOrderEntry + 'InvoiceUdateNoService',
  InvoiceGetList: ALL_ASMX.WebServiceRetailerOrderEntry + 'InvoiceGetList',
  GetStockCatList: ALL_ASMX.WebServiceStock + 'GetStockCatList',
  GetDistributor: ALL_ASMX.WebServiceRetailerOrderEntry + 'GetDistributor',
  GetStockBrandList: ALL_ASMX.WebServiceStock + 'GetStockBrandList',
  GetStockProductList: ALL_ASMX.WebServiceStock + 'GetStockProductList',
  GetStockShdListMultipleProducts:
    ALL_ASMX.WebServiceStock + 'GetStockShdListMultipleProducts',
  SerchSKUMultipleParams:
    ALL_ASMX.WebServiceRetailerOrderEntry + 'SerchSKUMultipleParams',
  InvoiceSearchSKU: ALL_ASMX.WebServiceRetailerOrderEntry + 'InvoiceSearchSKU',
  DistOrderInsert: ALL_ASMX.WebServiceRetailerOrderEntry + 'DistOrderInsert',
  GetStockPrdList: ALL_ASMX.WebServiceStock + 'GetStockPrdList',
  GetStockShdList: ALL_ASMX.WebServiceStock + 'GetStockShdList',
  SerchSKUMultipleParamsVr1:
    ALL_ASMX.WebServiceRetailerOrderEntry + 'SerchSKUMultipleParamsVr1',
  RetailerInsertUpdate:
    ALL_ASMX.WebServiceRetailerOrderEntry + 'RetailerInsertUpdate',
  OrderConfirmationSaksham:
    ALL_ASMX.WebServiceRetailerOrderEntry + 'OrderConfirmation',
  GetInvoiceDetails: ALL_ASMX.WebServiceRetailerOrderEntry + 'GetDetail',
  DistPendingRtlr: ALL_ASMX.WebServiceRetailerOrderEntry + 'DistPendingRtlr',
  DistPendingRtlrOrder:
    ALL_ASMX.WebServiceRetailerOrderEntry + 'DistPendingRtlrOrder',
  DistApproval_Vr1: ALL_ASMX.WebServiceRetailerOrderEntry + 'DistApproval_Vr1',
  ValidateAndInsertOrder:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.Billing + 'ValidateAndInsertOrder',
  GetBillto: ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.Billing + 'GetBillto',
  GetLovOrderType:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.Billing + 'GetLovOrderType',
  GetTP: ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.Billing + 'GetTP',
  GetSubD: ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.Billing + 'GetSubD',
  GetLovPaymentMethod:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.Billing + 'GetLovPaymentMentod',
  GetChq: ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.Billing + 'GetChq',
  OrderEntryValidate:
    ALL_ASMX.WebServiceRetailerOrderEntry + 'OrderEntryValidate',
  GetDistributorApplicableDealerList:
    ALL_ASMX.WebServiceTrx + 'GetDistributorApplicableDealerList',
  DistGetList: ALL_ASMX.WebServiceRetailerOrderEntry + 'DistGetList',
  GetSakshamOrderList: ALL_ASMX.WebServiceRetailerOrderEntry + 'GetList',
  RetailerInvoiceList:
    ALL_ASMX.WebServiceRetailerOrderEntry + 'RetailerInvoiceList',
  RetailerInvoiceGetDetail:
    ALL_ASMX.WebServiceRetailerOrderEntry + 'RetailerInvoiceGetDetail',
  RetailerInvoiceMRUpdate:
    ALL_ASMX.WebServiceRetailerOrderEntry + 'RetailerInvoiceMRUpdate',
  /* SAKSHAM APP END */

  /* CC DISTRIBUTOR APP START */
  DiscountGetDetails:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.CCDistributorOrdering +
    'DiscountGetDetails',
  DiscountSubmit:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.CCDistributorOrdering +
    'DiscountSubmit',
  MappingGetList:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.CCDistributorOrdering +
    'MappingGetList',
  DespatchGetHistory:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.CCDistributorOrdering +
    'InvoiceGetHistory',
  DespatchGetDetail:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.CCDistributorOrdering +
    'InvoiceGetDetail',
  /************ ORDER ENTRY START ************/
  GetOrderStatusLOV: ALL_ASMX.WebServiceRetailerOrderEntry + 'GetLOV',
  OrderEntryGetList:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.CCDistributorOrdering +
    'OrderEntryGetList',
  ProductCatgGet:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.CCDistributorOrdering +
    'ProductCatgGet',
  ProductBrandGet:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.CCDistributorOrdering +
    'ProductBrandGet',
  ProductGet:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.CCDistributorOrdering +
    'ProductGet',
  ProductSkuGet:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.CCDistributorOrdering +
    'ProductSkuGet',
  OrderEntryGetDetail:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.CCDistributorOrdering +
    'OrderEntryGetDetail',
  OrderInsertUpdateByRetailer:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.CCDistributorOrdering +
    'OrderInsertUpdateByRetailer',
  OrderInsertByDistributor:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.CCDistributorOrdering +
    'OrderInsertByDistributor',
  OrderConfirmation:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.CCDistributorOrdering +
    'OrderConfirmation',
  InvoiceInsertUpdate:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.CCDistributorOrdering +
    'InvoiceInsertUpdate',
  /************ ORDER ENTRY END ************/

  OrderApprovalGetPendingRetailer:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.CCDistributorOrdering +
    'OrderApprovalGetPendingRetailer',
  OrderApprovalGetPendingList:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.CCDistributorOrdering +
    'OrderApprovalGetPendingList',
  OrderApprovalUpdate:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.CCDistributorOrdering +
    'OrderApprovalUpdate',
  MappingGetDepot:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.CCDistributorOrdering +
    'MappingGetDepot',
  MappingInsertUpdate:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.CCDistributorOrdering +
    'MappingInsertUpdate',
  MappingGetDetail:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.CCDistributorOrdering +
    'MappingGetDeatil',
  DespatchGetList:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.CCDistributorOrdering +
    'InvoiceGetList',
  AppAccessUpdate:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.CCDistributorOrdering +
    'AppAccessUpdate',
  ResendCredentials:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.CCDistributorOrdering +
    'ResendCredentials',
  SubDealerDeactivate:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.CCDistributorOrdering +
    'SubDealerDeactivate',
  /* CC DISTRIBUTOR APP END */

  /* SHOP/PAINTER MEET START */
  Get_MeetLov: ALL_ASMX.WebServiceDGMeet + 'Get_MeetLov',
  Get_DG_MeetList: ALL_ASMX.WebServiceDGMeet + 'Get_DG_MeetList',
  Get_DG_MeetDetail: ALL_ASMX.WebServiceDGMeet + 'Get_DG_MeetDetails',
  Get_BD_MeetDetails: ALL_ASMX.WebServiceDGMeet + 'Get_BD_MeetDetails',
  FOCConfirmation: ALL_ASMX.WebServiceDGMeet + 'FOCConfirmation',
  /* SHOP/PAINTER MEET END */

  /* INFLUENCER SITE APPROVAL START */
  GetInfluencerSiteApprovalList:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.Miscellaneous +
    'GetInfluencerSiteApprovalList',
  InfluencerSiteApprovalStatusUpdate:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.Miscellaneous +
    'InfluencerSiteApprovalStatusUpdate',
  SiteMaterialReqApprovalGetList:
    ALL_ASMX.WebServiceLeadDetails + 'SiteMaterialReqApprovalGetList',
  GetMaterialReqList: ALL_ASMX.WebServiceLeadDetails + 'GetMaterialReqList',
  GetMaterialReqDtls: ALL_ASMX.WebServiceLeadDetails + 'GetMaterialReqDtls',
  GetMaterialReqCategoryList:
    ALL_ASMX.WebServiceLeadDetails + 'GetMaterialReqCategoryList',
  ApproveMaterialReq: ALL_ASMX.WebServiceLeadDetails + 'ApproveMaterialReq',
  /* INFLUENCER SITE APPROVAL END */

  /* URBAN SITE APPROVAL START */
  GetUrbanSiteApprovalDtls:
    ALL_ASMX.WebServiceDGMeet + 'GetUrbanSiteApprovalDtls',
  InsertUpdateUrbanSiteApprovReject:
    ALL_ASMX.WebServiceDGMeet + 'InsertUpdateUrbanSiteApprovReject',
  /* URBAN SITE APPROVAL END */

  /* CONTRACTOR APPROVAL START */
  InsertUpdateDealerPainterV1:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.Painter +
    'InsertUpdateDealerPainterV1',
  /* CONTRACTOR APPROVAL END */
};

export const SM_ENDPOINTS = {
  SecondarySales:
    ALL_ASMX.webServiceRegistration + 'GetSecondaryDataShaktiAppV1',
  GetRetailerList:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.DashBoard + 'GetRetailerList',
  BillingSession:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.Billing + 'StartBillingSession',
  AccountStatusDetails:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.DashBoard +
    'GetAccountStatusDetails',
  ConsumerSamplingList:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.DashBoard +
    'GetConsumerSamplingList',
  ConsumerSamplingDetails:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.DashBoard +
    'GetConsumerSamplingDetails',
  PremiumRetailsContractor:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.DashBoard +
    'GetPremiumRetailsContractorPortal',
  InsertPremierRetailContractorAcceptReject:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.DashBoard +
    'InsertPremierRetailContractor',
  OutStandingSlabWiseList:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.DashBoard +
    'GetOutStandingSlabWiseListv1',
  SalesGraphData:
    ALL_ASMX.webServiceRegistration + 'GetSalesGraphDataShaktiAppV1',
  SubDlrAccountStatus:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.DashBoard + 'GetChilsAcStatus',
  DashboardSalesSummary:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.DashBoard +
    'GetDashboardSalesSummaryShaktiAppV1',
  GetDashboardCardData:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.DashBoard + 'GetDashboardCardData',
  GetOrderThroughAppDetails:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.DashBoard +
    'GetOrderThroughAppDetails',
  GetPainterDetails: ALL_ASMX.WebServiceValueToken + 'GetPainterDetails',
  GetGCAExecutivePendingAttendanceList:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.DealerRecon +
    'GetGCAExecutivePendingAttendanceList',
  GetGCAExecutiveAttendanceApproveReject:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.DealerRecon +
    'GetGCAExecutiveAttendanceApproveReject',
  GetEliteCircleDlr: ALL_ASMX.webServiceRegistration + 'GetEliteCircleDlr',
  ValueTokenGetApplRegn:
    ALL_ASMX.WebServiceMiscellaneous + 'ValueTokenGetApplRegn',
  ValueTokenGetProdDtls:
    ALL_ASMX.WebServiceMiscellaneous + 'ValueTokenGetProdDtls',
  ValueTokenScan: ALL_ASMX.WebServiceValueToken + 'ValueTokenUpdatePainterVr6',
  GetMessageList:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.Dashboard + 'GetMessageList',
  VideoViewLogInsert:
    ALL_ASMX.WebServicePromotionalMessage + 'VideoViewLogInsert',
  SaveAmazonAddress:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.DashBoard + 'SaveAmazonAddress',
  GetAmazonAddress:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.DashBoard + 'GetAmazonAddress',
  EstimateGetList:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.ColorMixer + 'EstimateGetList',
  EstimateGetDetails:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.ColorMixer + 'EstimateGetDetails',
  EstimateInsert:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.ColorMixer + 'EstimateInsert',
  GetShadecard:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.ColorMixer + 'GetShadecard_Vr1',
  GetShadeSearch:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.ColorMixer + 'GetShadeSearch_Vr1',
  getCBProductList:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.ColorMixer + 'GetProduct_Vr1',
  GetPackSize:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.ColorMixer + 'GetPackSize',
  GetFormula: ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.ColorMixer + 'GetFormula',
  ValidateAccess:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.ColorMixer + 'ValidateAccess',
  GetConfigDetails:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.ColorMixer + 'GetConfigDetailsVr1',
  InsertConfigDetails:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.ColorMixer +
    'InsertConfigDetailsVr1',
  GetConfigBase:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.ColorMixer + 'GetConfigBase',
  InsertUpdateMultiuser:
    ALL_ASMX.WebServiceMultiUser + 'InsertUpdateMultiuserRequest',
  GetMultiuserList: ALL_ASMX.WebServiceMultiUser + 'GetMultiuserList',
  GetLeadMaterialList: ALL_ASMX.WebServiceLeadDetails + 'GetLeadMaterialList',
  GetLeadMaterialDtls: ALL_ASMX.WebServiceLeadDetails + 'GetLeadMaterialDtls',
  ApproveLeadMaterialReq:
    ALL_ASMX.WebServiceLeadDetails + 'ApproveLeadMaterialReq',
  GetMaterialReqCategoryList:
    ALL_ASMX.WebServiceLeadDetails + 'GetMaterialReqCategoryList',
  GetMaterialReqGroupList:
    ALL_ASMX.WebServiceLeadDetails + 'GetMaterialReqGroupList',
  GetMaterialReqPackList:
    ALL_ASMX.WebServiceLeadDetails + 'GetMaterialReqPackList',
  //==== [ Dashboard API for GST Inclusions ] ====
  GetApplicableDealerGstCn:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.DashBoard +
    'GetApplicableDealerGstCn',
  InsertDealerGstCn:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.DashBoard + 'InsertDealerGstCn',
  //==== [ Dealer Acknowledgement Details (Esambandh) ] ====
  EsambandhLoginTokenEntry:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.Esambandh + 'LoginTokenEntry',
  DealerAcknowledgementDetails:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.Esambandh +
    'DealerAcknowledgementDetailsGetV1',
  EsambandhAcknowledgementUpdate:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.Esambandh +
    'DealerAcknowledgementSave',
  // === [App Version Update] ===
  GetAppVersionUpdate: ALL_ASMX.webServiceRegistration + 'AppVersionGET',
  // === [App Version Update for ios] ===
  GetAppVersionUpdateforIOS:
    ALL_ASMX.webServiceRegistration + 'AppVersionGetNew',
  // === [GetMessage] ===
  GetMessage: ALL_ASMX.webServiceRegistration + 'GetMessage',
  // === [Dealer Location Update] ===
  DealerLocationSet:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.DashBoard + 'DealerLocationSet',
  APIDealerLocationGet:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.DashBoard + 'DealerLocationGet',
  // === [TMS] ===
  TaxiBookingDealerAvailableTrip:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.TripBooking +
    'GetTaxiBookingDealerAvailableTrip',
  InsertDealerTripDetails:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.TripBooking +
    'InsertDealerTripDetails',
  GetDealerTripList:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.TripBooking + 'GetDealerTripList',
  GetDealerTripDetails:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.TripBooking +
    'GetDealerTripDetails',
  DeleteDealerTrip:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.TripBooking +
    'DeleteDealerTripDetails',
  // === [Daily Invoice Mail] ===
  DailyInvoiceMail:
    ALL_ASMX.webServiceRegistration + 'GetDailyInvoiceMailDetails',
  DailyInvoiceMailUpdate:
    ALL_ASMX.webServiceRegistration + 'DailyInvoiceMailUpdate',
  GetDashboardSalesInvoiceItemLevel:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.DashBoard +
    'GetDashboardSalesInvoiceItemLevel',
  getEliteCircleDetails: ALL_ASMX.webServiceRegistration + 'getEliteCircleDetails',
  GetSlcPainterList: ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.SubDealer + 'GetSlcPainterList',
  GetSlcProductList: ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.SubDealer + 'GetSlcProductList',
  SubmitSlcApprovalData: ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.SubDealer + 'SubmitSlcApprovalData',
  SchemeLRPDlrSmry: ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.Painter + 'SchemeLRPgetDlrSmry',
  SchemeLRPsearchPntr: ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.Painter + 'SchemeLRPsearchPntr',
  SchemeLRPValidateOTP: ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.Painter + 'SchemeLRPvalidateOTP'
};

export const SP_ENDPOINTS = {
  //Esambandh Color Catalogue
  GetCategoryList:
    'esambandh/ms.product/api/1.0/ProductGuestAccess/GetCategoryList',
  SearchBrands: 'esambandh/ms.product/api/1.0/ProductGuestAccess/SearchBrands',
  GetAllShades: 'api/QuickOrderGuestAccess/GetAllShades',
  //Esambandh Shade Cards
  GetShadeCardList:
    'esambandh/ms.product/api/1.0/ProductGuestAccess/GetShadeCardList',
  //Esambandh Products
  GetCategoryDetails:
    'esambandh/ms.product/api/1.0/ProductGuestAccess/GetCategoryDetails',
  GetBrandDetails:
    'esambandh/ms.product/api/1.0/ProductGuestAccess/GetBrandDetails',
  GetSortByLov: 'esambandh/ms.product/api/1.0/ProductGuestAccess/GetSortByLov',
  //Esambandh XP TOOLS
  GetXPToolsList: '/API/DashBoard/GetXPToolsList',
  //Dashboard Details
  GetDashboardSalesTrxList:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.DashBoard +
    'GetDashboardSalesTrxList',
  //CreditNotesDetails
  GetCreditNotesDetails:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.DashBoard + 'GetCreditNotesDetails',
  //DebitNotesDetails
  GetDebitNotesDetails:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.DashBoard + 'GetDebitNotesDetails',
  //Display Scheme
  GetDisplaySchemeList:
    ALL_ASMX.WebServiceDisplayScheme_Vr1 + 'GetDisplaySchemeList',
  GetDisplaySchemeSlotListVr1:
    ALL_ASMX.WebServiceDisplayScheme_Vr1 + 'GetDisplaySchemeSlotListVr1',
  InsertUpdateDisplaySchemeImageVr1:
    ALL_ASMX.WebServiceDisplayScheme_Vr1 + 'InsertUpdateDisplaySchemeImageVr1',
  DeleteDisplaySchemeImage:
    ALL_ASMX.WebServiceDisplayScheme_Vr1 + 'DeleteDisplaySchemeImage',
  //Order List
  GetOrderList:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.DashBoard + 'GetOrderList',
  //Credit Status
  GetSchemeListVr1: ALL_ASMX.WebServiceRetailerCrLimit + 'GetSchemeListVr1',
  InsertUpdateDetails:
    ALL_ASMX.WebServiceRetailerCrLimit + 'InsertUpdateDetails',
  //Payment Due
  GetPaymentDue:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.DashBoard + 'GetPaymentDue',
  //Painter Lifting Confirmation
  PLCGetSchemeList: ALL_ASMX.WebServicePainter + 'PLCGetSchemeList',
  PLCGetPainterList: ALL_ASMX.WebServicePainter + 'PLCGetPainterList',
  PLCGetPntrProdList: ALL_ASMX.WebServicePainter + 'PLCGetPntrProdList',
  PLCGetSchmProdList: ALL_ASMX.WebServicePainter + 'PLCGetSchmProdList',
  PLCSubmitPntrProd: ALL_ASMX.WebServicePainter + 'PLCSubmitPntrProd',
  //Trial Coupons
  CNList: ALL_ASMX.WebServiceTrialToken + 'CNList',
  CNDetails: ALL_ASMX.WebServiceTrialToken + 'CNDetails',
  //Scan Trial Coupons
  ValidateTrialToken: ALL_ASMX.WebServiceTrialToken + 'ValidateTrialToken',
  TrialTokenUpdatePainter:
    ALL_ASMX.WebServiceTrialToken + 'TrialTokenUpdatePainter',
  //Pending CN
  PendingCNList: ALL_ASMX.WebServiceTrialToken + 'PendingCNList',
  //Primary Sales Details
  GetDashboardSales:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.DashBoard + 'GetDashboardSales',
  GetDashboardSalesProductLevel:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.DashBoard +
    'GetDashboardSalesProductLevel',
  GetDashboardSalesInvoiceLevel:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.DashBoard +
    'GetDashboardSalesInvoiceLevel',
  //Scratch And Win
  DealerScratchcardGetPending:
    ALL_ASMX.WebServiceDealerScratchCard + 'DealerScratchcardGetPending',
  DealerScratchcardUpdateScratch:
    ALL_ASMX.WebServiceDealerScratchCard + 'DealerScratchcardUpdateScratch',
  GetDealerScratchcardGetConsumed:
    ALL_ASMX.WebServiceDealerScratchCard + 'GetDealerScratchcardGetConsumed',
  //E-Val
  //E-Value CN
  CNListVr1: ALL_ASMX.WebServicePainterScheme + 'CNListVr1',
  CNDetailsEVal: ALL_ASMX.WebServicePainterScheme + 'CNDetails',
  //Pending CN
  PendingCNListVr1: ALL_ASMX.WebServicePainterScheme + 'PendingCNListVr1',
  //Token Enhancement
  GetSchemeListVr2: ALL_ASMX.WebServicePainterScheme + 'GetSchemeListVr2',
  ValidateOTPVr2: ALL_ASMX.WebServicePainterScheme + 'ValidateOTPVr2',
  //Miscellaneous
  //Idea Lead List
  GetIdeaLeadList: ALL_ASMX.WebServiceIdea + 'GetIdeaLeadList',
  //Contractor Term
  GetLOV: ALL_ASMX.WebServicePatmentTermAcceptance + 'GetLOV',
  GetPaymentTermListVr1:
    ALL_ASMX.WebServicePatmentTermAcceptance + 'GetPaymentTermListVr1',
  StatusUpdate: ALL_ASMX.WebServicePatmentTermAcceptance + 'StatusUpdate',
  //Urban Order
  GetUrbanLeadOrderList: ALL_ASMX.WebServiceIdea + 'GetUrbanLeadOrderListVr1',
  GetUrbanLeadOrderDtls: ALL_ASMX.WebServiceIdea + 'GetUrbanLeadOrderDtls',
  UrbanLeadOrderConfirmation:
    ALL_ASMX.WebServiceIdea + 'UrbanLeadOrderConfirmation',
  //Site Mapping
  GetSiteMappingDealerApprovalList:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.Prospect +
    'GetSiteMappingDealerApprovalList',
  UpdateStiteMaterialValApproveReject:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.Prospect +
    'UpdateStiteMaterialValApproveReject',
  GetMappingValueApprovalLovDtls:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.Prospect +
    'GetMappingValueApprovalLovDtls',
  GetDashboardPntrWiseLeadDtls:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.DashBoard +
    'GetDashboardPntrWiseLeadDtls',
  //Order Acceptance
  GetLovDetails:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.wholesaler + 'GetLovDetails',
  GetOrderListOrderAcceptance:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.wholesaler + 'GetOrderList',
  GetWholesalerOrderDetails:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.wholesaler + 'GetOrderDetails',
  OrderApproveReject:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.wholesaler + 'OrderApproveReject',
  //Flex Monitoring
  GetFlexMonitoringDealerFlexList:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.Miscellaneous +
    'GetFlexMonitoringDealerFlexList',
  GetFlexMonitoringDealerFlexDtls:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.Miscellaneous +
    'GetFlexMonitoringDealerFlexDtls',
  SubmitFlexMonitoringFlexConfirmation:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.Miscellaneous +
    'SubmitFlexMonitoringFlexConfirmation',
  GetPayUOnboardingURL: ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.DashBoard + 'GetPayUOnboardingURL',
};

export const PG_ENDPOINTS = {
  /* PRICE LIST  */
  GetPRDList: ALL_ASMX.WebServiceTrx + 'GetPRDList',
  GetSHDList: ALL_ASMX.WebServiceTrx + 'GetSHDList',
  GetSKUListVr1: ALL_ASMX.WebServiceTrx + 'GetSKUListVr1',
  //  Change Password
  ChangePassword: ALL_ASMX.webServiceRegistration + 'ChangePassword',
  // SchemeList
  GetSchemeList_Vr1: ALL_ASMX.WebServiceScheme + 'GetSchemeList_Vr1',
  // Depot Stock
  GetStockSkuListVr2: ALL_ASMX.WebServiceStock + 'GetStockSkuListVr2',
  // Sales Team
  DistributorSalesTeam_GetList:
    ALL_ASMX.WebServiceTeamInsurance + 'DistributorSalesTeam_GetList',
  DistributorSalesTeam_GetDetail:
    ALL_ASMX.WebServiceTeamInsurance + 'DistributorSalesTeam_GetDetail',
  DistributorSalesTeam_InsertUpdate:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.DashBoard +
    'DistributorSalesTeam_InsertUpdate',
  // Master Painter
  GetPainterListSearch_Vr1:
    ALL_ASMX.WebServiceLnWPtSummary + 'GetPainterListSearch_Vr1',
  GetPainterSecondarySales:
    ALL_ASMX.WebServiceLnWPtSummary + 'GetPainterSecondarySales',
  GetPainterToolsPurchased:
    ALL_ASMX.WebServiceLnWPtSummary + 'GetPainterToolsPurchased',
  // SUB DEALER KYC
  GetDealerKycDetails: ALL_ASMX.WebServiceSubDealerKyc + 'GetDealerKycDetails',
  InsertUpdateDealerKyc:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.SubDealer + 'InsertUpdateDealerKyc',
  AadhaarOTPRequest: ALL_ASMX.WebServiceSubDealerKyc + 'AadhaarOTPRequest',
  AadhaarOTPValidate: ALL_ASMX.WebServiceSubDealerKyc + 'AadhaarOTPValidate',
  //contractor Approval
  GetDealerPainterList:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.Painter + 'GetDealerPainterList',
  InsertUpdateDealerPainter:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.Painter +
    'InsertUpdateDealerPainter',
  // Prospect Site
  GetProspectLeadList:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.Prospect + 'GetProspectLeadList',
  SaveProspectLead:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.Prospect + 'SaveProspectLead',
  GetProspectLeadDetails:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.Prospect + 'GetProspectLeadDetails',
  //  Sell Out
  GetSOSchemeList: ALL_ASMX.WebServiceScheme + 'GetSOSchemeList',
  GetPainterSelloutDetails:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.Painter +
    'GetPainterSelloutDetails',
  // Cash Ws Sub Dealer Kyc
  GetDealer051cKycDetails:
    ALL_ASMX.WebServiceSubDealer051cKyc + 'GetDealer051cKycDetails',
  CashWsAadhaarOTPRequest:
    ALL_ASMX.WebServiceSubDealer051cKyc + 'AadhaarOTPRequest',
  CashWsAadhaarOTPValidate:
    ALL_ASMX.WebServiceSubDealer051cKyc + 'AadhaarOTPValidate',
  InsertUpdateDealer051cKyc:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.SubDealer +
    'InsertUpdateDealer051cKyc',

  RejectDealer051cKycStatus:
    ALL_ASMX.WebServiceSubDealer051cKyc + 'RejectDealer051cKycStatus',

  GetAadharKYCDetails: ALL_ASMX.WebServiceSubDealerKyc + 'GetAadharKYCDetails',
};

export const AS_ENDPOINTS = {
  GetOutStandingTypeList:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.DashBoard + 'GetLov',
  GetDashboardSalesOSTrx:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.DashBoard +
    'GetDashboardSalesOSTrx',
  TypeList: ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.DashBoard + 'GetLov',
  GetPaymentPendingDashboard:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.DashBoard +
    'GetPaymentPendingDashboard',
  GetTransactionSummaryDashboard:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.DashBoard +
    'GetTransactionSummaryDashboard',
  /* DEALER FEEDBACK */
  DealerFeedbackGetQuestions:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.ShaktiDealerFeedback +
    'GetDealerFeedbackQuesList',
  DealerFeedbackGetAnswerLov:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.ShaktiDealerFeedback +
    'GetDealerFeedbackAnsLov',
  DealerFeedbackInsertFeedback:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.ShaktiDealerFeedback +
    'InsertDealerFeedbackDtls',
  DealerFeedbackGetList:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.ShaktiDealerFeedback +
    'GetDealerFeedbackList',
  DealerFeedbackGetDetails:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.ShaktiDealerFeedback +
    'GetDealerFeedbackDetails',
  DealerFeedbackCheckMonthsGap:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.ShaktiDealerFeedback +
    'CheckFeedbackMonthsGap',
  GetIdeaSiteApprovalDtls:
    ALL_ASMX.WebServiceDGMeet + 'GetIdeaSiteApprovalDtls',
  InsertUpdateIdeaSiteApprovReject:
    ALL_ASMX.WebServiceDGMeet + 'InsertUpdateIdeaSiteApprovReject',
};

export const MM_ENDPOINTS = {
  //Site Sampling List
  GetSiteSamplingList: ALL_ASMX.WebServiceDGMeet + 'GetSamplingList',
  GetSiteSamplingDtls: ALL_ASMX.WebServiceDGMeet + 'GetSiteSamplingDtls',
  GetSiteConfirmation: ALL_ASMX.WebServiceDGMeet + 'SiteConfirmation',

  //Painter View
  GetAccessoriesReqList:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.Painter + 'GetAccessoriesReqList',
  GetPainterIdeaLinkList:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.Painter + 'GetPainterIdeaLinkList',
  GetPainterSelloutGift:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.Painter + 'GetPainterSelloutGift',
  GetPainterColorAppDetails:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.Painter +
    'GetPainterColorAppDetails',
  GetPainterSelloutPayment:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.Painter +
    'GetPainterSelloutPayment',
};

export const AD_ENDPOINTS = {
  LeadGetList:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.LeadManagement + 'LeadGetListVr1',
  CustomerPinCode_get_Vr1:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.LeadManagement +
    'CustomerPinCode_get_Vr1',
  SearchPainterList:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.LeadManagement +
    'SearchPainterList',
  ValidatePromoCode:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.LeadManagement +
    'ValidatePromoCode',
  GetOfferDetailsByPromoCode:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.LeadManagement +
    'GetOfferDetailsByPromoCode',
  LovDetails_get:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.LeadManagement + 'LovDetails_get',
  InsertCustomerLeadInfo:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.LeadManagement +
    'InsertCustomerLeadInfo',
  GetQuotationDetailsByLeadId:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.LeadManagement +
    'GetQuotationDetailsByLeadId',
  GetEshambandhOrderDetails:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.LeadManagement +
    'GetEshambandhOrderDetails',
  MakeCall: ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.LeadManagement + 'MakeCall',
  GetXCLeadType:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.LeadManagement + 'GetXCLeadType',
  GetXCLeadDashBoard:
    ROUTE_PREFIX.apiNoPrefix +
    ROUTE_PREFIX.LeadManagement +
    'GetXCLeadDashBoard',
};

export const LS_ENDPOINTS = {
  GetProductList:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.GiftCard + 'GetProductList',
  GetProductDtls:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.GiftCard + 'GetProductDtls',
  GetAvailableAmt:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.GiftCard + 'GetAvailableAmt',
  SubmitOrderDetails:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.GiftCard + 'SubmitOrderDetails',
  GetOrderDetails:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.GiftCard + 'GetOrderDetails',
  SendCardsMail:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.GiftCard + 'SendCardsMail',
};

export const ALL_ENDPOINTS = {
  /* COMMON ENDPOINTS START */
  CheckDealerCode: ALL_ASMX.webServiceRegistration + 'CheckDealerCode_Vr1',
  ValidateOTP: ALL_ASMX.webServiceRegistration + 'ValidOTP',
  GetDeviceInfo: ALL_ASMX.webServiceRegistration + 'GetDeviceInfo',
  ValidateUserLogin:
    ALL_ASMX.webServiceRegistration + 'ValidateUserLogin_NewWithVrLog',
  CheckSessionAndMsgCount:
    ALL_ASMX.webServiceRegistration + 'CheckSessionAndMsgCount',
  DeleteDeviceRegistration:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.Login + 'DeleteDeviceRegistration',
  ResetPassword:
    ROUTE_PREFIX.apiNoPrefix + ROUTE_PREFIX.Login + 'ResetPassword',
  /* COMMON ENDPOINTS END */

  ...AR_ENDPOINTS,
  ...SM_ENDPOINTS,
  ...SP_ENDPOINTS,
  ...PG_ENDPOINTS,
  ...AS_ENDPOINTS,
  ...MM_ENDPOINTS,
  ...AD_ENDPOINTS,
  ...LS_ENDPOINTS,
};
