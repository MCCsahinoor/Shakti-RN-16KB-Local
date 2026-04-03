import {PainterAcceptReject} from '../../../../domain/entities/ContractorApproval/contractorApprovalData';
import {
  I_BulkInsertUpdateDealerPainter_Request,
  I_Contractor_Approval_Request,
  I_Contractor_Submit_Request,
  IContratorApprovalRepository,
} from '../../../../domain/repositories/IContractorApprovalRepository';
import {ALL_ENDPOINTS} from '../../../adopter/Endpoints/endpoint';
import {PrivateHTTP} from '../../../adopter/http/PrivateHttp';
import {CREATE_FORMDATA} from '../../../services/network/network';

export class ContratorApprovalRepository
  implements IContratorApprovalRepository
{
  private readonly privateHttpWithHeaders: PrivateHTTP;

  constructor() {
    this.privateHttpWithHeaders = new PrivateHTTP({allowHeaders: true});
  }

  async getContrctorApproval(): Promise<any> {
    const res = await this.privateHttpWithHeaders.post<any>(
      ALL_ENDPOINTS.GetDealerPainterList,
      {},
    );
    const pendingPainter = res.data?.Ds?.PendingPainter || [];
    const approvedPainter = res.data?.Ds?.ApprovedPainter || [];
    const rejectPainter = res.data?.Ds?.RejectedPainter || [];

    return {
      NoOfRecord: res.data?.NoOfRecord || 0,
      Msg: res.data?.Msg?.en ?? '',
      PendingData: pendingPainter.map(
        (item: any) => new PainterAcceptReject(item),
      ),
      ApprovedData: approvedPainter.map(
        (item: any) => new PainterAcceptReject(item),
      ),
      RejectData: rejectPainter.map(
        (item: any) => new PainterAcceptReject(item),
      ),
      ValidUserYN: res.data?.UserValid?.ValidUserYN,
    };
  }

  async getContractorSubmit(data: I_Contractor_Submit_Request): Promise<any> {
    const formData = data ? CREATE_FORMDATA(data) : null;
    const res = await this.privateHttpWithHeaders.post<any>(
      ALL_ENDPOINTS.InsertUpdateDealerPainter,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}},
    );
    return {
      NoOfRecord: res.data?.NoOfRecord ?? 0,
      ValidUserYN: res.data?.UserValid?.ValidUserYN ?? '',
      Msg: res.data?.Msg.en || '',
    };
  }

  async bulkinsertUpdateDealerPainter(
    data: I_BulkInsertUpdateDealerPainter_Request[],
  ): Promise<any> {
    const res = await this.privateHttpWithHeaders.post<any>(
      ALL_ENDPOINTS.InsertUpdateDealerPainterV1,
      data,
    );
    return {
      NoOfRecord: res.data?.NoOfRecord ?? 0,
      ValidUserYN: res.data?.UserValid?.ValidUserYN ?? '',
      Msg: res.data?.Msg.en || '',
    };
  }
}
