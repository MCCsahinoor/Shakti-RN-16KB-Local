export interface I_UserApplicableMenuDetails {
  mm_grp_id: number;
  mm_grp_name: string;
  mm_menu_img_path: string;
  child_menu: ChildMenu[];
  child_group: ChildGroup[];
}

export interface ChildGroup {
  mm_grp_id: number;
  mm_grp_name: string;
  mm_menu_img_path: string;
  child_menu: ChildMenu[];
  child_group: ChildGroup[];
}

export interface ChildMenu {
  mm_menu_code: number;
  mm_menu_name: string;
  mm_menu_icon: string;
  mm_menu_link: string;
  mm_menu_icon_app: string;
  mm_web_form_link: string | null;
  mm_web_yn: MmWebYn;
  sub_child_menu: ChildMenu[] | null;
}

export enum MmWebYn {
  N = 'N',
  Y = 'Y',
  Empty = '',
  Blank = ' ',
}

export class UserApplicableMenuDetails {
  private readonly child_menu: ChildMenu[];
  private readonly child_group: ChildGroup[];
  private readonly mm_grp_id: number;
  private readonly mm_grp_name: string;
  private readonly mm_menu_img_path: string;

  constructor(props: I_UserApplicableMenuDetails) {
    this.child_menu = props.child_menu;
    this.child_group = props.child_group;
    this.mm_grp_id = props.mm_grp_id;
    this.mm_grp_name = props.mm_grp_name;
    this.mm_menu_img_path = props.mm_menu_img_path;
  }

  public get childMenu(): ChildMenu[] {
    return this.child_menu;
  }

  public get childGroup(): ChildGroup[] {
    return this.child_group;
  }

  public get mmGrpId(): number {
    return this.mm_grp_id;
  }

  public get mmGrpName(): string {
    return this.mm_grp_name;
  }

  public get mmMenuImgPath(): string {
    return this.mm_menu_img_path;
  }
}
