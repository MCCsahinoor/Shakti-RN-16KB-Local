export interface I_UserApplicableMenu {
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
