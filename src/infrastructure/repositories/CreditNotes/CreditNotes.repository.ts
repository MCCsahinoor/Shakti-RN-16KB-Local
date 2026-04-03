import {
  CreditNotesData,
  CreditNotesListPageIgnation,
} from '../../../domain/entities/CreditNotes/CreditNotesList';
import {
  CreditNotesTypeList,
  CreditNotesTypeListResponse,
  CreditNotesTypeListResult,
} from '../../../domain/entities/CreditNotes/CreditNotesTypeList';
import {
  RetailerList,
  RetailerTypeListResponse,
  RetailerTypeListResult,
} from '../../../domain/entities/CreditNotes/ReatailerTypeList';
import {
  ICreditNotesListDataAll,
  ICreditNotesListRepository,
  ICreditNotesListRequestParams,
  IGetRetailerListParams,
} from '../../../domain/repositories/ICreditNotesRepository';
import {ALL_ENDPOINTS} from '../../adopter/Endpoints/endpoint';
import {PrivateHTTP} from '../../adopter/http/PrivateHttp';
import {CREATE_FORMDATA} from '../../services/network/network';
import {
  ICreditNoteListApiResponse,
  RetailerListResponse,
} from './CreditNotes.interface';

export class CreditNotesRepository implements ICreditNotesListRepository {
  privateHttp: PrivateHTTP;

  constructor() {
    this.privateHttp = new PrivateHTTP({allowHeaders: true});
  }

  async getDashboardSalesTrxList(
    credentials: ICreditNotesListRequestParams,
  ): Promise<ICreditNotesListDataAll> {
    const formData = credentials ? CREATE_FORMDATA(credentials) : null;
    const res = await this.privateHttp.post<ICreditNoteListApiResponse>(
      ALL_ENDPOINTS.GetDashboardSalesTrxList,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}},
    );
    const mainData = res.data;
    return {
      NoOfRecord: mainData?.NoOfRecord ?? 0,
      Msg: mainData?.Msg?.en ?? '',
      ValidUserYN: mainData?.UserValid.ValidUserYN ?? '',
      CreditListData:
        mainData?.Ds?.[0]?.Value?.map(
          (item: any) => new CreditNotesData(item),
        ) ?? [],
      PageIgnationData:
        mainData?.Ds?.[1]?.Value?.map(
          (item: any) => new CreditNotesListPageIgnation(item),
        ) ?? [],
    };
  }

  async getCreditNotesTypeList(): Promise<CreditNotesTypeListResult> {
    const formData = null;
    const res = await this.privateHttp.post<any>(
      ALL_ENDPOINTS.TypeList,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}},
    );
    const mainData = res.data;

    return {
      result:
        mainData?.Ds?.[0]?.Value?.map(
          (item: any) => new CreditNotesTypeList(item),
        ) ?? [],
      isValid: mainData?.UserValid?.ValidUserYN === 'Y' ? true : false,
    };
  }

  async getRetailerList(
    credentials: IGetRetailerListParams,
  ): Promise<RetailerTypeListResult> {
    const formData = credentials ? CREATE_FORMDATA(credentials) : null;
    const res = await this.privateHttp.post<RetailerListResponse>(
      ALL_ENDPOINTS.GetRetailerList,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}},
    );
    const mainData = res.data;

    return {
      result:
        mainData?.Ds?.[0]?.Value?.map((item: any) => new RetailerList(item)) ??
        [],
      isValid: mainData?.UserValid?.ValidUserYN === 'Y' ? true : false,
    };
  }
}
