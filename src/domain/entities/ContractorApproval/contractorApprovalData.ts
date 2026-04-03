//   PAINTER

export interface PainterProps {
  PainterName: string;
  PainterCode: string;
  PainterMobile: string;
  DlrCode: string;
  LwPoints: string;
  status: string;
  p_type: string;
}
export class PainterAcceptReject {
  private readonly PainterCode: string;
  private readonly PainterMobile: string;
  private readonly DlrCode: string;
  private readonly LwPoints: string;
  private readonly status: string;
  private readonly PainterName: string;
  private readonly p_type: string;

  constructor(props: PainterProps) {
    this.PainterCode = props.PainterCode;
    this.PainterMobile = props.PainterMobile;
    this.DlrCode = props.DlrCode;
    this.LwPoints = props.LwPoints;
    this.status = props.status;
    this.PainterName = props.PainterName;
    this.p_type = props.p_type;
  }

  public get AcceptRejectPainterCode(): string {
    return this.PainterCode;
  }
  public get AcceptRejectPainterName(): string {
    return this.PainterName;
  }

  public get AcceptRejectPainterMobile(): string {
    return this.PainterMobile;
  }
  public get AcceptRejectPainterDlrCode(): string {
    return this.DlrCode;
  }

  public get AcceptRejectPainterLwPoints(): string {
    return this.LwPoints;
  }
  public get AcceptRejectPainterStatus(): string {
    return this.status;
  }
  public get AcceptRejectPainterPType(): string {
    return this.p_type;
  }
}
