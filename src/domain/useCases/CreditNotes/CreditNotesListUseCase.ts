import {
  ICreditNotesListDataAll,
  ICreditNotesListRepository,
  ICreditNotesListRequestParams,
} from '../../repositories/ICreditNotesRepository';

export class CreditNotesListUseCase {
  constructor(
    private readonly CreditNotesRepository: ICreditNotesListRepository,
  ) {}

  async execute(
    credentials: ICreditNotesListRequestParams,
  ): Promise<ICreditNotesListDataAll> {
    return await this.CreditNotesRepository.getDashboardSalesTrxList(
      credentials,
    );
  }
}
