export interface I_Prospective_Site_Request {
  searchKey: string;
}

export interface I_Prospective_Submit_Request {
  plId: Number;

  plCustomerName: string;
  plAddress: string;
  plState: string;
  plCity: string;
  plTown: string;
  plLandmark: string;
  plPin: string;
  plMobile: string;
  plProjectValue: string;
  createdUser: string;
}

export interface I_Prospective_Details_Request {
  pl_id: Number;
}

export interface IProspectiveSiteRepository {
  //   getContrctorApproval(): Promise<any>;
  getProspectiveSiteList(data: I_Prospective_Site_Request): Promise<any>;
  getProspectiveSubmit(data: I_Prospective_Submit_Request): Promise<any>;
  getProspectiveDetails(data: I_Prospective_Details_Request): Promise<any>;
}
