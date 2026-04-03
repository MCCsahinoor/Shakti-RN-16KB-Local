export interface IIdeaApprovalItem {
  cli_auto_id: number;
  regn_new: string;
  depot_name: string;
  name_of_project_site: string;
  site_address_details: string;
  cli_source: string;
  associated_idea: string;
  cli_supply_contractor_yn: string;
  contractor_name: string;
  cli_painting_type: string;
  PaintingType: string;
  cli_lead_category_type: string;
  cli_created_app: string;
  cli_assigned_depot: string;
  cli_no_of_rooms: number;
  cli_no_of_floors: number;
  cli_mobile_no: string;
  cli_email: string;
  cli_flat: string;
  cli_area: string;
  cli_landmark: string;
  cli_town: string;
  cli_state: string;
  cli_pin_code: string;
  cli_lead_id: string;
  cli_lead_status: string;
  cli_assign_status: string;
  cli_lead_guid: string;
  cli_idea_guid: string;
  cli_painting_category: string;
  cli_salutation: string;
  cli_int_ext_type: string;
  cli_carpet_area: number;
  cli_opportunity: string;
  cli_material_supply: string;
  cli_completed_on: string;
  cli_lead_type: string;
  cli_estimate_val_lac: number;
  cli_wc_val_lac: number;
  cli_emulsion_val_lac: number;
  cli_wp_val_lac: number;
  cli_others_val_lac: number;
  cli_billing_type: string;
  cli_idea_apprv_yn: string;
  cli_dealer_apprv_on: string;
  cli_dealer_remarks: string;
  cli_dealer_tlv_val: number;
  longitude: string;
  latitude: string;
  accuracy: string;
  visited_yn: string;
  cli_lead_date: string;
  dealer_apprv_status: string;
}

export class IdeaApprovalItem {
  private readonly data: IIdeaApprovalItem;

  constructor(props: Partial<IIdeaApprovalItem> = {}) {
    this.data = {
      cli_auto_id: props.cli_auto_id || 0,
      regn_new: props.regn_new || '',
      depot_name: props.depot_name || '',
      name_of_project_site: props.name_of_project_site || '',
      site_address_details: props.site_address_details || '',
      cli_source: props.cli_source || '',
      associated_idea: props.associated_idea || '',
      cli_supply_contractor_yn: props.cli_supply_contractor_yn || '',
      contractor_name: props.contractor_name || '',
      cli_painting_type: props.cli_painting_type || '',
      PaintingType: props.PaintingType || '',
      cli_lead_category_type: props.cli_lead_category_type || '',
      cli_created_app: props.cli_created_app || '',
      cli_assigned_depot: props.cli_assigned_depot || '',
      cli_no_of_rooms: props.cli_no_of_rooms || 0,
      cli_no_of_floors: props.cli_no_of_floors || 0,
      cli_mobile_no: props.cli_mobile_no || '',
      cli_email: props.cli_email || '',
      cli_flat: props.cli_flat || '',
      cli_area: props.cli_area || '',
      cli_landmark: props.cli_landmark || '',
      cli_town: props.cli_town || '',
      cli_state: props.cli_state || '',
      cli_pin_code: props.cli_pin_code || '',
      cli_lead_id: props.cli_lead_id || '',
      cli_lead_status: props.cli_lead_status || '',
      cli_assign_status: props.cli_assign_status || '',
      cli_lead_guid: props.cli_lead_guid || '',
      cli_idea_guid: props.cli_idea_guid || '',
      cli_painting_category: props.cli_painting_category || '',
      cli_salutation: props.cli_salutation || '',
      cli_int_ext_type: props.cli_int_ext_type || '',
      cli_carpet_area: props.cli_carpet_area || 0,
      cli_opportunity: props.cli_opportunity || '',
      cli_material_supply: props.cli_material_supply || '',
      cli_completed_on: props.cli_completed_on || '',
      cli_lead_type: props.cli_lead_type || '',
      cli_estimate_val_lac: props.cli_estimate_val_lac || 0,
      cli_wc_val_lac: props.cli_wc_val_lac || 0,
      cli_emulsion_val_lac: props.cli_emulsion_val_lac || 0,
      cli_wp_val_lac: props.cli_wp_val_lac || 0,
      cli_others_val_lac: props.cli_others_val_lac || 0,
      cli_billing_type: props.cli_billing_type || '',
      cli_idea_apprv_yn: props.cli_idea_apprv_yn || '',
      cli_dealer_apprv_on: props.cli_dealer_apprv_on || '',
      cli_dealer_remarks: props.cli_dealer_remarks || '',
      cli_dealer_tlv_val: props.cli_dealer_tlv_val || 0,
      longitude: props.longitude || '',
      latitude: props.latitude || '',
      accuracy: props.accuracy || '',
      visited_yn: props.visited_yn || '',
      cli_lead_date: props.cli_lead_date || '',
      dealer_apprv_status: props.dealer_apprv_status || '',
    };
  }

  public get Data(): IIdeaApprovalItem {
    return this.data;
  }

  // Field getters
  public get CliAutoId(): number {
    return this.data.cli_auto_id;
  }

  public get RegnNew(): string {
    return this.data.regn_new;
  }

  public get DepotName(): string {
    return this.data.depot_name;
  }

  public get NameOfProjectSite(): string {
    return this.data.name_of_project_site;
  }

  public get SiteAddressDetails(): string {
    return this.data.site_address_details;
  }

  public get CliSource(): string {
    return this.data.cli_source;
  }

  public get AssociatedIdea(): string {
    return this.data.associated_idea;
  }

  public get CliSupplyContractorYn(): string {
    return this.data.cli_supply_contractor_yn;
  }

  public get ContractorName(): string {
    return this.data.contractor_name;
  }

  public get CliPaintingType(): string {
    return this.data.cli_painting_type;
  }

  public get PaintingType(): string {
    return this.data.PaintingType;
  }

  public get CliLeadCategoryType(): string {
    return this.data.cli_lead_category_type;
  }

  public get CliCreatedApp(): string {
    return this.data.cli_created_app;
  }

  public get CliAssignedDepot(): string {
    return this.data.cli_assigned_depot;
  }

  public get CliNoOfRooms(): number {
    return this.data.cli_no_of_rooms;
  }

  public get CliNoOfFloors(): number {
    return this.data.cli_no_of_floors;
  }

  public get CliMobileNo(): string {
    return this.data.cli_mobile_no;
  }

  public get CliEmail(): string {
    return this.data.cli_email;
  }

  public get CliFlat(): string {
    return this.data.cli_flat;
  }

  public get CliArea(): string {
    return this.data.cli_area;
  }

  public get CliLandmark(): string {
    return this.data.cli_landmark;
  }

  public get CliTown(): string {
    return this.data.cli_town;
  }

  public get CliState(): string {
    return this.data.cli_state;
  }

  public get CliPinCode(): string {
    return this.data.cli_pin_code;
  }

  public get CliLeadId(): string {
    return this.data.cli_lead_id;
  }

  public get CliLeadGuid(): string {
    return this.data.cli_lead_guid;
  }

  public get CliLeadStatus(): string {
    return this.data.cli_lead_status;
  }

  public get CliAssignStatus(): string {
    return this.data.cli_assign_status;
  }

  public get CliPaintingCategory(): string {
    return this.data.cli_painting_category;
  }

  public get CliIntExtType(): string {
    return this.data.cli_int_ext_type;
  }

  public get CliCarpetArea(): number {
    return this.data.cli_carpet_area;
  }

  public get CliEstimateValLac(): number {
    return this.data.cli_estimate_val_lac || 0;
  }

  public get DealerTlvVal(): number {
    return this.data.cli_dealer_tlv_val || 0;
  }

  public get CliIdeaApprvYn(): string {
    return this.data.cli_idea_apprv_yn;
  }

  public get CliWcValLac(): number {
    return this.data.cli_wc_val_lac || 0;
  }

  public get CliEmulsionValLac(): number {
    return this.data.cli_emulsion_val_lac || 0;
  }

  public get CliWpValLac(): number {
    return this.data.cli_wp_val_lac || 0;
  }

  public get CliOthersValLac(): number {
    return this.data.cli_others_val_lac || 0;
  }

  public get CliDealerApprvOn(): string {
    return this.data.cli_dealer_apprv_on;
  }

  public get CliDealerRemarks(): string {
    return this.data.cli_dealer_remarks;
  }

  public get CliLeadDate(): string {
    return this.data.cli_lead_date;
  }

  public get Longitude(): string {
    return this.data.longitude;
  }

  public get Latitude(): string {
    return this.data.latitude;
  }

  public get Accuracy(): string {
    return this.data.accuracy;
  }

  public get VisitedYn(): string {
    return this.data.visited_yn;
  }

  public get DealerApprvStatus(): string {
    return this.data.dealer_apprv_status;
  }
}