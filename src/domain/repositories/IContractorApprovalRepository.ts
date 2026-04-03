export interface I_Contractor_Approval_Request {
  UserId: string;
}

export interface I_Contractor_Submit_Request {
  painterCode: string;
  dealerCode: string;
  approvedYN: string;
  p_type: string;
}

export interface I_BulkInsertUpdateDealerPainter_Request {
  DlrCode: string;
  PainterCode: string;
  ApprovedYN: string;
  pType: string;
}

export interface IContratorApprovalRepository {
  getContrctorApproval(): Promise<any>;
  getContractorSubmit(data: I_Contractor_Submit_Request): Promise<any>;
  bulkinsertUpdateDealerPainter(
    data: I_BulkInsertUpdateDealerPainter_Request[],
  ): Promise<any>;
}
