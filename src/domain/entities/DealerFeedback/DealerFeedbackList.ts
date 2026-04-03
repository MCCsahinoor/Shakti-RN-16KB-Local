export type DealerFeedbackListProps = {
  hdr_id: number;
  depot_name: string;
  dealer_name: string;
  pdf_link: string;
  other_feedback: string;
  created_date: string;
};

export class DealerFeedbackList {
  private readonly hdrId: number;
  private readonly depotName: string;
  private readonly dealerName: string;
  private readonly pdfLink: string;
  private readonly otherFeedback: string;
  private readonly createdDate: string;

  constructor(props: DealerFeedbackListProps) {
    this.hdrId = props.hdr_id;
    this.depotName = props.depot_name;
    this.dealerName = props.dealer_name;
    this.pdfLink = props.pdf_link;
    this.otherFeedback = props.other_feedback;
    this.createdDate = props.created_date;
  }

  public get HeaderId(): number {
    return this.hdrId;
  }

  public get DepotName(): string {
    return this.depotName;
  }

  public get DealerName(): string {
    return this.dealerName;
  }

  public get PdfLink(): string {
    return this.pdfLink;
  }

  public get OtherFeedback(): string {
    return this.otherFeedback;
  }

  public get CreatedDate(): string {
    return this.createdDate;
  }
}
