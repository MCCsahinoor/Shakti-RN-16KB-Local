export class CCDistMappingListItem {
  sd_dist_code: string;
  sd_id: string;
  sd_name: string;
  sd_address1: string;
  sd_address2: string;
  sd_pin: string;
  sd_contact_person: string;
  sd_contact_no: string;
  dist_name: string;
  sd_state: string;
  sd_gstin: string;
  sd_gstin_yn: string;
  active: string;
  sd_app_access_yn: string;
  sd_depot_code: string;

  constructor(data: any) {
    this.sd_dist_code = data.sd_dist_code;
    this.sd_id = data.sd_id;
    this.sd_name = data.sd_name;
    this.sd_address1 = data.sd_address1;
    this.sd_address2 = data.sd_address2;
    this.sd_pin = data.sd_pin;
    this.sd_contact_person = data.sd_contact_person;
    this.sd_contact_no = data.sd_contact_no;
    this.dist_name = data.dist_name;
    this.sd_state = data.sd_state;
    this.sd_gstin = data.sd_gstin;
    this.sd_gstin_yn = data.sd_gstin_yn;
    this.active = data.active;
    this.sd_app_access_yn = data.sd_app_access_yn;
    this.sd_depot_code = data.sd_depot_code;
  }
}

export class CCDistMappingListResponse {
  private readonly mappingList: CCDistMappingListItem[];

  constructor(data: any[]) {
    this.mappingList =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: any) => new CCDistMappingListItem(item)) || [];
  }

  public get MappingList(): CCDistMappingListItem[] {
    return this.mappingList;
  }
}
