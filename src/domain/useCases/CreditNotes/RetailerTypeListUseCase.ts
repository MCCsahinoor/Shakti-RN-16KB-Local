import {RetailerTypeListResult} from '../../entities/CreditNotes/ReatailerTypeList';
import {
  ICreditNotesListRepository,
  IGetRetailerListParams,
} from '../../repositories/ICreditNotesRepository';

export class RetailerTypeListUseCase {
  constructor(
    private readonly CreditNotesRepository: ICreditNotesListRepository,
  ) {}

  async execute(
    credentials: IGetRetailerListParams,
  ): Promise<RetailerTypeListResult> {
    return await this.CreditNotesRepository.getRetailerList(credentials);
  }
}
