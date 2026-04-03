import {ProspectSiteList} from '../../../domain/entities/ProspectSite/prospectData';
import {ProspectSiteDetails} from '../../../domain/entities/ProspectSite/ProspectDataDetails';
import {
  I_Prospective_Details_Request,
  I_Prospective_Site_Request,
  I_Prospective_Submit_Request,
  IProspectiveSiteRepository,
} from '../../../domain/repositories/IProspectSiteRepository';
import {ALL_ENDPOINTS} from '../../adopter/Endpoints/endpoint';
import {PrivateHTTP} from '../../adopter/http/PrivateHttp';
import {CREATE_FORMDATA} from '../../services/network/network';
// import { PrivateHTTP } from "../../adopter/http/PrivateHttp";

export class ProspectiveSiteRepository implements IProspectiveSiteRepository {
  private readonly privateHttpWithHeaders: PrivateHTTP;
  private readonly privateHttp: PrivateHTTP;

  constructor() {
    this.privateHttp = new PrivateHTTP({allowHeaders: false});
    this.privateHttpWithHeaders = new PrivateHTTP({allowHeaders: true});
  }

  async getProspectiveSiteList(data: I_Prospective_Site_Request): Promise<any> {
    const res = await this.privateHttpWithHeaders.post<any>(
      ALL_ENDPOINTS.GetProspectLeadList,
      {params: data},
    );
    const prospectList = res.data?.Ds || [];

    return {
      NoOfRecord: res.data?.NoOfRecord || 0,
      Msg: res.data?.Msg?.en ?? '',
      data: prospectList.map((item: any) => new ProspectSiteList(item)),
    };
  }

  async getProspectiveSubmit(data: I_Prospective_Submit_Request): Promise<any> {
    const formData = data ? CREATE_FORMDATA(data) : null;
    const res = await this.privateHttpWithHeaders.post<any>(
      ALL_ENDPOINTS.SaveProspectLead,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}},
    );
    const prospectSubmit = res.data?.Ds || [];

    return {
      NoOfRecord: res.data?.NoOfRecord || 0,
      Msg: res.data?.Msg?.en ?? '',
      isValidUser: res.data?.UserValid.ValidUserYN ?? '',
      // data: prospectList.map((item: any) => new ProspectSiteList(item)),
    };
  }

  async getProspectiveDetails(
    data: I_Prospective_Details_Request,
  ): Promise<any> {
    const res = await this.privateHttpWithHeaders.post<any>(
      ALL_ENDPOINTS.GetProspectLeadDetails,

      {}, // body
      {
        params: data,
      },
    );
    const prospectDetails = res.data.Ds;
    console.log('this is prospectlist data repo====>>', prospectDetails);

    return {
      NoOfRecord: res.data?.NoOfRecord || 0,
      Msg: res.data?.Msg?.en ?? '',
      data: prospectDetails,
      // data: prospectDetails.map((item: any) => new ProspectSiteDetails(item)),
    };
  }
}
