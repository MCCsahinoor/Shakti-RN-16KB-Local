export interface IUrbanSiteApprovalItem {
  ulm_id: number;
  regn_new: string;
  depot_name: string;
  rps_name_of_project_site: string;
  site_address_details: string;
  lead_source: string | null;
  associated_idea: string;
  turnkey_cont_yn: string;
  turnkey_contr_name: string;
  painting_type: string;
  project_type: string;
  type_of_site: string;
  Int_painting_yn: string;
  Ext_painting_yn: string;
  int_brand: string;
  ext_brand: string;
  ulm_bathroom_wf_required_yn: string;
  ulm_tile_adhesive_yn: string;
  ulm_tile_grout_yn: string;
  ulm_foundation_dpc_required_yn: string;
  ulm_basement_yn: string;
  ulm_wall_cementatious_yn: string;
  ulm_raft_hdpe_yn: string;
  ulm_wall_sbs_yn: string;
  ulm_roof_coatings_required_yn: string;
  ulm_admixture_required_yn: string;
  ulm_exterior_textures_required_yn: string;
  ulm_repair_product_yn: string;
  ulm_total_project_value: number;
  dealer_tlv_val: number;
  ulm_dealer_apprv_yn: string;
  ulm_Int_painting_value: number;
  ulm_Ext_painting_value: number;
  ulm_bathroom_wf_value: number;
  ulm_tile_adhesive_value: number;
  ulm_basement_DPC_value: number;
  ulm_foundation_DPC_value: number;
  ulm_roof_coatings_value: number;
  ulm_admixture_value: number;
  ulm_exterior_textures_value: number;
  ulm_exterior_putty_value: number;
  ulm_tile_grout_value: number;
  ulm_wall_cementatious_value: number;
  ulm_wall_sbs_value: number;
  ulm_raft_cementatious_value: number;
  ulm_raft_hdpe_value: number;
  repair_product_value: number;
  putty_value: number;
  putty_required_yn: string;
  longitude: string;
  latitude: string;
  accuracy: string;
  visited_yn: string;
  associated_contr_name: string;
  dealer_apprv_status: string;
  ulm_lead_status: string;
}

export class UrbanSiteApprovalItem {
  private readonly data: IUrbanSiteApprovalItem;

  constructor(props: Partial<IUrbanSiteApprovalItem> = {}) {
    this.data = {
      ulm_id: props.ulm_id || 0,
      regn_new: props.regn_new || '',
      depot_name: props.depot_name || '',
      rps_name_of_project_site: props.rps_name_of_project_site || '',
      site_address_details: props.site_address_details || '',
      lead_source: props.lead_source || null,
      associated_idea: props.associated_idea || '',
      turnkey_cont_yn: props.turnkey_cont_yn || '',
      turnkey_contr_name: props.turnkey_contr_name || '',
      painting_type: props.painting_type || '',
      project_type: props.project_type || '',
      type_of_site: props.type_of_site || '',
      Int_painting_yn: props.Int_painting_yn || '',
      Ext_painting_yn: props.Ext_painting_yn || '',
      int_brand: props.int_brand || '',
      ext_brand: props.ext_brand || '',
      ulm_bathroom_wf_required_yn: props.ulm_bathroom_wf_required_yn || '',
      ulm_tile_adhesive_yn: props.ulm_tile_adhesive_yn || '',
      ulm_tile_grout_yn: props.ulm_tile_grout_yn || '',
      ulm_foundation_dpc_required_yn:
        props.ulm_foundation_dpc_required_yn || '',
      ulm_basement_yn: props.ulm_basement_yn || '',
      ulm_wall_cementatious_yn: props.ulm_wall_cementatious_yn || '',
      ulm_raft_hdpe_yn: props.ulm_raft_hdpe_yn || '',
      ulm_wall_sbs_yn: props.ulm_wall_sbs_yn || '',
      ulm_roof_coatings_required_yn: props.ulm_roof_coatings_required_yn || '',
      ulm_admixture_required_yn: props.ulm_admixture_required_yn || '',
      ulm_exterior_textures_required_yn:
        props.ulm_exterior_textures_required_yn || '',
      ulm_repair_product_yn: props.ulm_repair_product_yn || '',
      ulm_total_project_value: props.ulm_total_project_value || 0,
      dealer_tlv_val: props.dealer_tlv_val || 0,
      ulm_dealer_apprv_yn: props.ulm_dealer_apprv_yn || '',
      ulm_Int_painting_value: props.ulm_Int_painting_value || 0,
      ulm_Ext_painting_value: props.ulm_Ext_painting_value || 0,
      ulm_bathroom_wf_value: props.ulm_bathroom_wf_value || 0,
      ulm_tile_adhesive_value: props.ulm_tile_adhesive_value || 0,
      ulm_basement_DPC_value: props.ulm_basement_DPC_value || 0,
      ulm_foundation_DPC_value: props.ulm_foundation_DPC_value || 0,
      ulm_roof_coatings_value: props.ulm_roof_coatings_value || 0,
      ulm_admixture_value: props.ulm_admixture_value || 0,
      ulm_exterior_textures_value: props.ulm_exterior_textures_value || 0,
      ulm_exterior_putty_value: props.ulm_exterior_putty_value || 0,
      ulm_tile_grout_value: props.ulm_tile_grout_value || 0,
      ulm_wall_cementatious_value: props.ulm_wall_cementatious_value || 0,
      ulm_wall_sbs_value: props.ulm_wall_sbs_value || 0,
      ulm_raft_cementatious_value: props.ulm_raft_cementatious_value || 0,
      ulm_raft_hdpe_value: props.ulm_raft_hdpe_value || 0,
      repair_product_value: props.repair_product_value || 0,
      putty_value: props.putty_value || 0,
      putty_required_yn: props.putty_required_yn || '',
      longitude: props.longitude || '',
      latitude: props.latitude || '',
      accuracy: props.accuracy || '',
      visited_yn: props.visited_yn || '',
      associated_contr_name: props.associated_contr_name || '',
      dealer_apprv_status: props.dealer_apprv_status || '',
      ulm_lead_status: props.ulm_lead_status || '',
    };
  }

  public get Data(): IUrbanSiteApprovalItem {
    return this.data;
  }

  // Field getters
  public get UlmId(): number {
    return this.data.ulm_id;
  }

  public get RegnNew(): string {
    return this.data.regn_new;
  }

  public get DepotName(): string {
    return this.data.depot_name;
  }

  public get RpsNameOfProjectSite(): string {
    return this.data.rps_name_of_project_site;
  }

  public get SiteAddressDetails(): string {
    return this.data.site_address_details;
  }

  public get LeadSource(): string | null {
    return this.data.lead_source;
  }

  public get AssociatedIdea(): string {
    return this.data.associated_idea;
  }

  public get TurnkeyContYn(): string {
    return this.data.turnkey_cont_yn;
  }

  public get TurnkeyContrName(): string {
    return this.data.turnkey_contr_name;
  }

  public get PaintingType(): string {
    return this.data.painting_type;
  }

  public get ProjectType(): string {
    return this.data.project_type;
  }

  public get TypeOfSite(): string {
    return this.data.type_of_site;
  }

  public get IntPaintingYn(): string {
    return this.data.Int_painting_yn;
  }

  public get ExtPaintingYn(): string {
    return this.data.Ext_painting_yn;
  }

  public get IntBrand(): string {
    return this.data.int_brand;
  }

  public get ExtBrand(): string {
    return this.data.ext_brand;
  }

  public get UlmBathroomWfRequiredYn(): string {
    return this.data.ulm_bathroom_wf_required_yn;
  }

  public get UlmTileAdhesiveYn(): string {
    return this.data.ulm_tile_adhesive_yn;
  }

  public get UlmTileGroutYn(): string {
    return this.data.ulm_tile_grout_yn;
  }

  public get UlmFoundationDpcRequiredYn(): string {
    return this.data.ulm_foundation_dpc_required_yn;
  }

  public get UlmBasementYn(): string {
    return this.data.ulm_basement_yn;
  }

  public get UlmWallCementatiousYn(): string {
    return this.data.ulm_wall_cementatious_yn;
  }

  public get UlmRaftHdpeYn(): string {
    return this.data.ulm_raft_hdpe_yn;
  }

  public get UlmWallSbsYn(): string {
    return this.data.ulm_wall_sbs_yn;
  }

  public get UlmRoofCoatingsRequiredYn(): string {
    return this.data.ulm_roof_coatings_required_yn;
  }

  public get UlmAdmixtureRequiredYn(): string {
    return this.data.ulm_admixture_required_yn;
  }

  public get UlmExteriorTexturesRequiredYn(): string {
    return this.data.ulm_exterior_textures_required_yn;
  }

  public get UlmRepairProductYn(): string {
    return this.data.ulm_repair_product_yn;
  }

  public get UlmTotalProjectValue(): number {
    return this.data.ulm_total_project_value || 0;
  }

  public get DealerTlvVal(): number {
    return this.data.dealer_tlv_val || 0;
  }

  public get UlmDealerApprvYn(): string {
    return this.data.ulm_dealer_apprv_yn;
  }

  public get UlmIntPaintingValue(): number {
    return this.data.ulm_Int_painting_value || 0;
  }

  public get UlmExtPaintingValue(): number {
    return this.data.ulm_Ext_painting_value || 0;
  }

  public get UlmBathroomWfValue(): number {
    return this.data.ulm_bathroom_wf_value || 0;
  }

  public get UlmTileAdhesiveValue(): number {
    return this.data.ulm_tile_adhesive_value || 0;
  }

  public get UlmBasementDpcValue(): number {
    return this.data.ulm_basement_DPC_value || 0;
  }

  public get UlmFoundationDpcValue(): number {
    return this.data.ulm_foundation_DPC_value || 0;
  }

  public get UlmRoofCoatingsValue(): number {
    return this.data.ulm_roof_coatings_value || 0;
  }

  public get UlmAdmixtureValue(): number {
    return this.data.ulm_admixture_value || 0;
  }

  public get UlmExteriorTexturesValue(): number {
    return this.data.ulm_exterior_textures_value || 0;
  }

  public get UlmExteriorPuttyValue(): number {
    return this.data.ulm_exterior_putty_value || 0;
  }

  public get UlmTileGroutValue(): number {
    return this.data.ulm_tile_grout_value || 0;
  }

  public get UlmWallCementatiousValue(): number {
    return this.data.ulm_wall_cementatious_value || 0;
  }

  public get UlmWallSbsValue(): number {
    return this.data.ulm_wall_sbs_value || 0;
  }

  public get UlmRaftCementatiousValue(): number {
    return this.data.ulm_raft_cementatious_value || 0;
  }

  public get UlmRaftHdpeValue(): number {
    return this.data.ulm_raft_hdpe_value || 0;
  }

  public get RepairProductValue(): number {
    return this.data.repair_product_value || 0;
  }

  public get PuttyValue(): number {
    return this.data.putty_value || 0;
  }

  public get PuttyRequiredYn(): string {
    return this.data.putty_required_yn;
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

  public get AssociatedContrName(): string {
    return this.data.associated_contr_name;
  }

  public get DealerApprvStatus(): string {
    return this.data.dealer_apprv_status;
  }

  public get UlmLeadStatus(): string {
    return this.data.ulm_lead_status;
  }
}
