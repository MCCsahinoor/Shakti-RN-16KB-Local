import {IChequeInventoryRepository} from '../../repositories/IChequeInventoryRepository';
import {IGetChqListParams} from '../../repositories/IChequeInventoryRepository';

export class ChqListUseCase {
  constructor(
    private readonly chequeInventoryRepository: IChequeInventoryRepository,
  ) {}

  async execute(params: IGetChqListParams): Promise<any> {
    return this.chequeInventoryRepository.GetChqList(params);
  }
}
