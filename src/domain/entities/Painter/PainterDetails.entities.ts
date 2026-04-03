import moment from "moment";
import { AccessoriesReqList, BankDetails, PainterColorAppDetailsList, PainterIdeaLinkList, PainterInfo, PainterSellout_Gift_List, PaymentList } from "../../../infrastructure/repositories/Painters/Painter.interface";

export class PainterDetailsEntity {
    private readonly painterDetails: PainterInfo[];

    constructor(data: PainterInfo[]) {
        this.painterDetails = data;
    }

    public get PainterCode(): string {
        return this.painterDetails[0].painter_code;
    }

    public get PainterName(): string {
        return this.painterDetails[0].painter_name;
    }

    public get PainterMobileNo(): string {
        return this.painterDetails[0].painter_mobile;
    }

    public get PainterGuid(): string {
        return this.painterDetails[0].painter_guid;
    }

    public get MaxTokenCount(): number {
        return this.painterDetails[0].max_token_cnt;
    }

    public get SfPainterId(): string {
        return this.painterDetails[0].sf_painter_id;
    }

    public get ListPainterModel(): string {
        return this.painterDetails[0].listPainterModel ?? '';
    }
}

export class AccessoriesReqListEntity {
    private readonly accessoriesReqList: AccessoriesReqList;

    constructor(data: AccessoriesReqList) {
        this.accessoriesReqList = data;
    }

    public get ReqId(): number {
        return this.accessoriesReqList.reqId;
    }

    public get PainterGuid(): string {
        return this.accessoriesReqList.painterGuid;
    }

    public get PainterName(): string {
        return this.accessoriesReqList.painter_name;
    }

    public get PainterCode(): string {
        return this.accessoriesReqList.painter_code;
    }

    public get PainterMobile(): string {
        return this.accessoriesReqList.painter_mobile;
    }

    public get AccessoriesType(): string {
        return this.accessoriesReqList.accessories_type;
    }

    public get DealerName(): string {
        return this.accessoriesReqList.dealerName;
    }

    public get DateOfPurchase(): string {
        return this.accessoriesReqList.date_of_purchase;
    }

    public get Qty(): number {
        return this.accessoriesReqList.qty;
    }

    public get ApprovedQty(): number {
        return this.accessoriesReqList.approved_qty;
    }

    public get Status(): string {
        return this.accessoriesReqList.status;
    }
}

export class PainterIdeaLinkListEntity {
    private readonly painterIdeaLinkList: PainterIdeaLinkList;

    constructor(data: PainterIdeaLinkList) {
        this.painterIdeaLinkList = data;
    }

    public get Regn(): string {
        return this.painterIdeaLinkList.regn;
    }

    public get DepotName(): string {
        return this.painterIdeaLinkList.depot_name;
    }

    public get IdeaType(): any {
        return this.painterIdeaLinkList.idea_type;
    }

    public get IdeaId(): number {
        return this.painterIdeaLinkList.idea_id;
    }

    public get IdeaNameOfFirm(): string {
        return this.painterIdeaLinkList.idea_name_of_firm;
    }

    public get MobileNumber(): string {
        return this.painterIdeaLinkList.mobile_number;
    }

    public get RegistrationStatus(): string {
        return this.painterIdeaLinkList.registration_status;
    }
}
export class PainterSelloutGiftEntity {
    private readonly painterSelloutGiftList: PainterSellout_Gift_List;

    constructor(data: PainterSellout_Gift_List) {
        this.painterSelloutGiftList = data;
    }

    public get SchemeId(): string {
        return this.painterSelloutGiftList.schemeId;
    }

    public get GiftDesc(): string {
        return this.painterSelloutGiftList.giftDesc;
    }

    public get GiftQty(): number {
        return this.painterSelloutGiftList.giftQty;
    }

    public get RwdRs(): number {
        return this.painterSelloutGiftList.rwdRs;
    }

    public get Status(): string {
        return this.painterSelloutGiftList.status;
    }
}

export class PainterColorAppDetailsEntity {
    private readonly painterColorAppDetails: PainterColorAppDetailsList;

    constructor(data: PainterColorAppDetailsList) {
        this.painterColorAppDetails = data;
    }

    public get SenderMobileNumber(): string {
        return this.painterColorAppDetails.SenderMobileNumber;
    }

    public get SharedDate(): string {
        return moment(this.painterColorAppDetails.SharedDate).format('DD/MM/YYYY');
    }

    public get SharedColorPallete(): string {
        return this.painterColorAppDetails.SharedColorPallete;
    }
}

export class PainterSelloutPaymentEntity {
    private readonly painterSelloutPayment: PaymentList;

    constructor(data: PaymentList) {
        this.painterSelloutPayment = data;
    }

    public get PaymentId(): number {
        return this.painterSelloutPayment.PaymentId;
    }

    public get BankTrxId(): string {
        return this.painterSelloutPayment.BankTrxId;
    }

    public get RwdRs(): string {
        return this.painterSelloutPayment.PVbtAmount;
    }

    public get PTaxAmount(): number {
        return this.painterSelloutPayment.PTaxAmount;
    }

    public get PAmount(): number {
        return this.painterSelloutPayment.PAmount;
    }

    public get PVbtAmount(): string {
        return this.painterSelloutPayment.PVbtAmount;
    }

    public get BankStatus(): string {
        if (this.painterSelloutPayment.BankCreditedDate) {
            return `${this.painterSelloutPayment.BankStatus} on ${this.painterSelloutPayment.BankCreditedDate}`;
        } else {
            return this.painterSelloutPayment.BankStatus;
        }
    }

    public get BankCreditedDate(): string {
        return this.painterSelloutPayment.BankCreditedDate;
    }
}

export class BankDetailsEntity {
    private readonly bankDetails: BankDetails;

    constructor(data: BankDetails) {
        this.bankDetails = data;
    }

    public get BankName(): string {
        return this.bankDetails.BankName;
    }

    public get AccNo(): string {
        return this.bankDetails.AccNo;
    }

    public get IFSCCode(): string {
        return this.bankDetails.IFSCCode;
    }
}
