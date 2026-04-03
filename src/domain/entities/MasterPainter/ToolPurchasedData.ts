export interface ToolPurchasedDataProps {
  painter_code: string;
  painter_mobile: string;
  dealer_code: string;
  tool_code: string;
  qty: string;
}

export class ToolPurchasedData {
  private readonly painter_code: string;
  private readonly painter_mobile: string;
  private readonly dealer_code: string;
  private readonly tool_code: string;
  private readonly qty: string;

  constructor(props: ToolPurchasedDataProps) {
    this.painter_code = props.painter_code;
    this.painter_mobile = props.painter_mobile;
    this.dealer_code = props.dealer_code;
    this.tool_code = props.tool_code;
    this.qty = props.qty;
  }

  public get PainterCode(): string {
    return this.painter_code;
  }

  public get PainterMobile(): string {
    return this.painter_mobile;
  }
  public get DealerCode(): string {
    return this.dealer_code;
  }

  public get ToolCode(): string {
    return this.tool_code;
  }

  public get Qty(): string {
    return this.qty;
  }
}
