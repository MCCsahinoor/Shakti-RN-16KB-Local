import {IChequeInventoryRepository} from '../../repositories/IChequeInventoryRepository';
import {IGetDlrListParams} from '../../repositories/IChequeInventoryRepository';

export class DlrListUseCase {
  constructor(
    private readonly chequeInventoryRepository: IChequeInventoryRepository,
  ) {}

  async execute(params: IGetDlrListParams): Promise<any> {
    return this.chequeInventoryRepository.GetDlrList(params);
  }
}
