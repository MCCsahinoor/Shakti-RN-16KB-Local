export interface LWPointDataProps {
  pss_painter_code: string;
  pss_painter_mobile: string;
  pss_product: string;
  pss_lift_quantity: string;
  pss_lift_points: string;
}

export class LWPointData {
  private readonly pss_painter_code: string;
  private readonly pss_painter_mobile: string;
  private readonly pss_product: string;
  private readonly pss_lift_quantity: string;
  private readonly pss_lift_points: string;

  constructor(props: LWPointDataProps) {
    this.pss_painter_code = props.pss_painter_code;
    this.pss_painter_mobile = props.pss_painter_mobile;
    this.pss_product = props.pss_product;
    this.pss_lift_quantity = props.pss_lift_quantity;
    this.pss_lift_points = props.pss_lift_points;
  }

  public get PainterCode(): string {
    return this.pss_painter_code;
  }

  public get PainterMobile(): string {
    return this.pss_painter_mobile;
  }
  public get PainterProduct(): string {
    return this.pss_product;
  }

  public get LiftQuantity(): string {
    return this.pss_lift_quantity;
  }

  public get LiftPoint(): string {
    return this.pss_lift_points;
  }
}
