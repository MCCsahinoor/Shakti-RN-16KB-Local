export class CCDistMappingDetailItem {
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
  sd_location: string;
  sd_pan: string;
  active: string;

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
    this.sd_location = data.sd_location;
    this.sd_pan = data.sd_pan;
    this.active = data.active;
  }
}

export class CCDistMappingDetailResponse {
  private readonly mappingDetail: CCDistMappingDetailItem[];

  constructor(data: any[]) {
    this.mappingDetail =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: any) => new CCDistMappingDetailItem(item)) || [];
  }

  public get MappingDetail(): CCDistMappingDetailItem[] {
    return this.mappingDetail;
  }
}
