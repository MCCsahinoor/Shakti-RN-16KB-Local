import { Colors } from '../../../presentation/theme/theme';

export interface MasterPainterDataProps {
  depot_code: string;
  reg_dlr_code: string;
  dlr_dealer_name: string;
  painter_code: string;
  painter_mobile: string;
  painter_name: string;
  painter_type: string;
  lw_reg_ty: string;
  painter_active: string;
  tot_lw_point_ty: string;
  no_tool_purchased: string;
  tot_lw_point_ly: string;
  LastSyncDate: string;
  use_suvidha_app: string;
  core_painter: string;
  no_of_sub_painter: string;
  kyc_status: string;
  tot_gift_ty: string;
  tot_payment_ty: string;
  count_of_idea: number;
  color_app_yn: string;
  palettes_shade_no: number;
  acc_req_cnt: number;
  exclusive_yn: string;
  kcm_total_point: number;
  csat_score: number;
  painter_guid: string;
  kc_name: string;
  first_login_date: string;
  last_login_date: string;
}

type GridDataInput = {
  label: string;
  Value: MasterPainterDataProps;
};

type GridLabel = {
  label: string;
};

export class MasterPainterData {
  private readonly depot_code: string;
  private readonly reg_dlr_code: string;
  private readonly dlr_dealer_name: string;
  private readonly painter_code: string;
  private readonly painter_mobile: string;
  private readonly painter_name: string;
  private readonly painter_type: string;
  private readonly lw_reg_ty: string;
  private readonly painter_active: string;
  private readonly tot_lw_point_ty: string;
  private readonly LastSyncDate: string;
  private readonly use_suvidha_app: string;
  private readonly core_painter: string;
  private readonly no_of_sub_painter: string;
  private readonly tot_lw_point_ly: string;
  private readonly no_tool_purchased: string;
  private readonly kyc_status: string;
  private readonly tot_gift_ty: string;
  private readonly tot_payment_ty: string;
  private readonly count_of_idea: number;
  private readonly color_app_yn: string;
  private readonly palettes_shade_no: number;
  private readonly acc_req_cnt: number;
  private readonly exclusive_yn: string;
  private readonly kcm_total_point: number;
  private readonly csat_score: number;
  private readonly painter_guid: string;
  private readonly kc_name: string;
  private readonly first_login_date: string;
  private readonly last_login_date: string;

  constructor(props: MasterPainterDataProps) {
    this.depot_code = props.depot_code;
    this.reg_dlr_code = props.reg_dlr_code;
    this.dlr_dealer_name = props.dlr_dealer_name;
    this.painter_code = props.painter_code;
    this.painter_mobile = props.painter_mobile;
    this.painter_name = props.painter_name;
    this.painter_type = props.painter_type;
    this.lw_reg_ty = props.lw_reg_ty;
    this.painter_active = props.painter_active;
    this.tot_lw_point_ty = props.tot_lw_point_ty || '0';
    this.LastSyncDate = props.LastSyncDate;
    this.use_suvidha_app = props.use_suvidha_app;
    this.core_painter = props.core_painter;
    this.no_of_sub_painter = props.no_of_sub_painter;
    this.tot_lw_point_ly = props.tot_lw_point_ly || '0';
    this.no_tool_purchased = props.no_tool_purchased || '0';
    this.kyc_status = props.kyc_status;
    this.tot_gift_ty = props.tot_gift_ty || '0';
    this.tot_payment_ty = props.tot_payment_ty || '0';
    this.count_of_idea = props.count_of_idea || 0;
    this.color_app_yn = props.color_app_yn;
    this.palettes_shade_no = props.palettes_shade_no || 0;
    this.acc_req_cnt = props.acc_req_cnt || 0;
    this.exclusive_yn = props.exclusive_yn;
    this.kcm_total_point = props.kcm_total_point || 0;
    this.csat_score = props.csat_score || 0;
    this.painter_guid = props.painter_guid;
    this.kc_name = props.kc_name;
    this.first_login_date = props.first_login_date;
    this.last_login_date = props.last_login_date;
  }

  public get MasterPainterDepotCode(): string {
    return this.depot_code;
  }

  public get MasterPainterDealerCode(): string {
    return this.reg_dlr_code;
  }
  public get MasterPainterDealerName(): string {
    return this.dlr_dealer_name;
  }

  public get MasterPainterCode(): string {
    return this.painter_code;
  }

  public get MasterPainterMobile(): string {
    return this.painter_mobile;
  }

  public get MasterPainterName(): string {
    return this.painter_name;
  }
  public get MasterPainterType(): string {
    return this.painter_type;
  }

  public get MasterPainterRegType(): string {
    return this.lw_reg_ty;
  }

  public get MasterPainterActive(): string {
    return this.painter_active;
  }

  public get MasterPainterPointType(): string {
    return this.tot_lw_point_ty;
  }
  public get MasterPainterSyncDate(): string {
    return this.LastSyncDate;
  }

  public get MasterPainterSuvidhaApp(): string {
    return this.use_suvidha_app;
  }
  public get MasterPainterCorePainter(): string {
    return this.core_painter;
  }

  public get MasterPainterSubPainter(): string {
    return this.no_of_sub_painter;
  }

  public get MasterPainterPainterGuide(): string {
    return this.painter_guid;
  }

  public get MasterPainterFirstLoginDate(): string {
    return this.first_login_date;
  }

  public get MasterPainterLastLoginDate(): string {
    return this.last_login_date;
  }

  private masterPainterGridData() {
    const gridCardData = [
      {
        value: this.use_suvidha_app?.toLowerCase() === 'y' ? 'Yes' : 'No',
        label: 'Suvidha App',
        color: Colors.primary_shades_bg_5 + '10',
        borderColor: Colors.primary_shades_bg_5,
        clickable: false,
      },
      {
        value: this.core_painter.toLowerCase() === 'y' ? 'Yes' : 'No',
        label: 'Core Painter',
        color: Colors.color_green + '10',
        clickable: false,
      },
      {
        value: this.no_of_sub_painter,
        label: 'Sub Painter',
        color: Colors.color_yellow + '10',
        clickable: false,
      },
      {
        value: this.tot_lw_point_ly,
        label: 'LY L & W Point',
        color: Colors.primary_shades_bg_5 + '10',
        clickable: this.isValidValue(this.tot_lw_point_ly),
      },
      {
        value: this.tot_lw_point_ty,
        label: 'TY L & W Point',
        color: Colors.color_green + '10',
        clickable: this.isValidValue(this.tot_lw_point_ty),
      },
      {
        value: this.no_tool_purchased,
        label: 'Tools Purchased',
        color: Colors.color_yellow + '10',
        clickable: this.isValidValue(this.no_tool_purchased),
      },
      {
        value: this.csat_score,
        label: 'CSAT RATING',
        color: Colors.color_yellow + '10',
        clickable: false,
      },
      {
        value: this.kyc_status,
        label: 'KYC Status',
        color: this.kyc_status?.toLowerCase() === 'completed' ? Colors.color_green + '10' : this.kyc_status?.toLowerCase() === 'partially' ? Colors.color_yellow + '10' : this.kyc_status?.toLowerCase() === 'submitted' ? Colors.color_light_blue + '10' : (this.kyc_status?.toLowerCase() === 'pending' || this.kyc_status?.toLowerCase() === 'mismatch' || this.kyc_status?.toLowerCase() === 'rejected') ? Colors.color_red + '10' : '',
        clickable: false,
      },
      {
        value: this.tot_gift_ty,
        label: 'Gift',
        color: Colors.color_DimLight_blue + '10',
        clickable: this.isValidValue(this.tot_gift_ty),
      },
      {
        value: this.tot_payment_ty,
        label: 'DBT',
        color: Colors.primary_shades_bg_1 + '10',
        clickable: this.isValidValue(this.tot_payment_ty),
      },
      {
        value: this.count_of_idea,
        label: 'Linked Idea',
        color: Colors.color_Soft_red + '10',
        clickable: this.isValidValue(this.count_of_idea),
      },
      {
        value: this.color_app_yn,
        label: 'My Color App',
        color: Colors.color_amber + '10',
        clickable: this.color_app_yn?.toLowerCase() === 'yes' ? true : false,
      },
      {
        value: this.palettes_shade_no,
        label: 'No. of Palettes Shared',
        color: Colors.color_dark_gray + '10',
        clickable: this.isValidValue(this.palettes_shade_no),
      },
      {
        value: this.acc_req_cnt,
        label: 'Accessories',
        color: Colors.color_light_blue + '10',
        clickable: this.isValidValue(this.acc_req_cnt),
      },
      {
        value: this.exclusive_yn?.toLowerCase() === 'y' ? 'Yes' : 'No',
        label: 'TSI Exclusive Painter',
        color: Colors.color_dark_aqua + '10',
        clickable: false,
      },
      {
        value: this.kcm_total_point,
        label: 'CKC Approved Point',
        color: Colors.secondary_shades_bg_2 + '10',
        clickable: false,
      },
    ];

    return gridCardData;
  }

  public getAllGridData(): any {
    return this.masterPainterGridData();
  }

  private isValidValue(value: string | number | null | undefined): boolean {
    if (value === null || value === undefined || value === '' || value === '0' || value === 0) {
      return false;
    }
    return true;
  }
}

export interface MasterPainterDataPropsWithFinYear extends MasterPainterDataProps {
  fin_year: string;
}
