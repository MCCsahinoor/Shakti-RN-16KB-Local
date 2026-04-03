import {
  IDeliveryLocationRepository,
  IGetAddressDetailsAgainstBillToParams,
  IInsertDealerDeliveryLocationAddressDetails_Vr1Params,
  IGetVirtualOrgListParams,
  IDeleteDealerDeliveryLocationParams,
} from '../../../domain/repositories/IDeliveryLocationRepository';
import {ALL_ENDPOINTS} from '../../adopter/Endpoints/endpoint';
import {PrivateHTTP} from '../../adopter/http/PrivateHttp';
import {
  DealerWiseBillToList,
  DealerWiseBillResponse,
  DealerWiseBillResult,
} from '../../../domain/entities/AccountsWithBerger/DealerWiseBillToList';
import {
  AddressDetailsAgainstBillTo,
  AddressDetailsResponse,
} from '../../../domain/entities/AccountsWithBerger/AddressDetailsAgainstBillTo';
import {
  VirtualOrgList,
  VirtualOrgListResult,
} from '../../../domain/entities/AccountsWithBerger/VirtualOrgList';
import {
  StateMasterList,
  StateMasterListResponse,
} from '../../../domain/entities/AccountsWithBerger/StateMasterList';
import {VirtualOrgListResponse} from '../../../domain/entities/AccountsWithBerger/VirtualOrgList';
import {getHeaders} from '../../services/network/network';

export class DeliveryLocationRepository implements IDeliveryLocationRepository {
  private readonly privateHttp: PrivateHTTP;

  constructor() {
    this.privateHttp = new PrivateHTTP({allowHeaders: true});
  }

  async GetDealerWiseBillToList(): Promise<DealerWiseBillResult> {
    const response = await this.privateHttp.get(
      ALL_ENDPOINTS.GetDealerWiseBillToList,
    );
    return response?.data
      ? DealerWiseBillToList.processResponse(
          response.data as DealerWiseBillResponse,
        )
      : {result: [], isValid: false};
  }

  async GetAddressDetailsAgainstBillTo(
    params: IGetAddressDetailsAgainstBillToParams,
  ): Promise<any> {
    const response = await this.privateHttp.get(
      ALL_ENDPOINTS.GetAddressDetailsAgainstBillTo,
      {params},
    );
    return response?.data
      ? AddressDetailsAgainstBillTo.processResponse(
          response.data as AddressDetailsResponse,
        )
      : {dealerInfo: [], billToAddresses: [], isValid: false};
  }

  async GetStateMasterList(): Promise<any> {
    const response = await this.privateHttp.get(
      ALL_ENDPOINTS.GetStateMasterList,
    );
    return response?.data
      ? StateMasterList.processResponse(
          response.data as StateMasterListResponse,
        )
      : {result: [], isValid: false};
  }

  async GetVirtualOrgList(
    params: IGetVirtualOrgListParams,
  ): Promise<VirtualOrgListResult> {
    const response = await this.privateHttp.get(
      ALL_ENDPOINTS.GetVirtualOrgList,
      {params},
    );
    return response?.data
      ? VirtualOrgList.processResponse(response.data as VirtualOrgListResponse)
      : {result: [], isValid: false};
  }

  async InsertDealerDeliveryLocationAddressDetails_Vr1(
    params: IInsertDealerDeliveryLocationAddressDetails_Vr1Params,
  ): Promise<any> {
    const response = await this.privateHttp.get<any>(
      ALL_ENDPOINTS.InsertDealerDeliveryLocationAddressDetails_Vr1,
      {params: params, ...getHeaders()},
    );
    return {
      Msg: response.data?.Msg?.en,
      ValidUserYN: response.data?.UserValid?.ValidUserYN,
      NoOfRecord: response.data?.NoOfRecord,
    };
  }

  async DeleteDealerDeliveryLocation(
    params: IDeleteDealerDeliveryLocationParams,
  ): Promise<any> {
    const response = await this.privateHttp.get<any>(
      ALL_ENDPOINTS.DeleteDealerDeliveryLocation,
      {params: params, ...getHeaders()},
    );

    return {
      Msg: response?.data?.Msg?.en,
      ValidUserYN: response?.data?.UserValid?.ValidUserYN,
      NoOfRecord: response?.data?.NoOfRecord,
    };
  }
}
