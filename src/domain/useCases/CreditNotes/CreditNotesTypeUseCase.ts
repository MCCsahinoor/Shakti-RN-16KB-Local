import {CreditNotesTypeListResult} from '../../entities/CreditNotes/CreditNotesTypeList';
import {ICreditNotesListRepository} from '../../repositories/ICreditNotesRepository';

export class CreditNotesTypeUseCase {
  constructor(
    private readonly CreditNotesRepository: ICreditNotesListRepository,
  ) {}

  async execute(): Promise<CreditNotesTypeListResult> {
    return await this.CreditNotesRepository.getCreditNotesTypeList();
  }
}
