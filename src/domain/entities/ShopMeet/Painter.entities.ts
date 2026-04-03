export interface IPainterItem {
  ma_id: string;
  ma_meet_id: string;
  ma_painter_id: string;
  ma_painter_name: string;
  ma_painter_mobile: string;
  ma_otp: string;
  ma_otp_expire_time: string;
  ma_otp_validate_yn: string;
  registered_yn: string;
  product_name: string;
  sample_sku: string;
  sku_code: string;
  sku_apprv_yn: string;
  entered_otp: string;
}

export class PainterItem {
  private readonly data: IPainterItem;
  constructor(props: Partial<IPainterItem> = {}) {
    this.data = {
      ma_id: props.ma_id || '',
      ma_meet_id: props.ma_meet_id || '',
      ma_painter_id: props.ma_painter_id || '',
      ma_painter_name: props.ma_painter_name || '',
      ma_painter_mobile: props.ma_painter_mobile || '',
      ma_otp: props.ma_otp || '',
      ma_otp_expire_time: props.ma_otp_expire_time || '',
      ma_otp_validate_yn: props.ma_otp_validate_yn || '',
      registered_yn: props.registered_yn || '',
      product_name: props.product_name || '',
      sample_sku: props.sample_sku || '',
      sku_code: props.sku_code || '',
      sku_apprv_yn: props.sku_apprv_yn || '',
      entered_otp: '',
    };
  }
  public get Data(): IPainterItem {
    return this.data;
  }
  public get MaId(): string {
    return this.data.ma_id;
  }
  public get MaMeetId(): string {
    return this.data.ma_meet_id;
  }
  public get MaPainterId(): string {
    return this.data.ma_painter_id;
  }
  public get MaPainterName(): string {
    return this.data.ma_painter_name;
  }
  public get MaPainterMobile(): string {
    return this.data.ma_painter_mobile;
  }
  public get MaOtp(): string {
    return this.data.ma_otp;
  }
  public get MaOtpExpireTime(): string {
    return this.data.ma_otp_expire_time;
  }
  public get MaOtpValidateYn(): string {
    return this.data.ma_otp_validate_yn;
  }
  public get RegisteredYn(): string {
    return this.data.registered_yn;
  }
  public get ProductName(): string {
    return this.data.product_name;
  }
  public get SampleSku(): string {
    return this.data.sample_sku;
  }
  public get SkuCode(): string {
    return this.data.sku_code;
  }
  public get SkuApprvYn(): string {
    return this.data.sku_apprv_yn;
  }
  public get EnteredOtp(): string {
    return this.data.entered_otp;
  }
}
