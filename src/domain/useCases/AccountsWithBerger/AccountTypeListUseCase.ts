import {IAccountStatementRepository} from '../../repositories/IAccountStatementRepository';
import {AccountTypeListResult} from '../../entities/AccountsWithBerger/AccountTypeList';

export class AccountTypeListUseCase {
  constructor(
    private readonly accountsWithBergerRepository: IAccountStatementRepository,
  ) {}

  async execute(): Promise<AccountTypeListResult> {
    return await this.accountsWithBergerRepository.getAccountTypeList();
  }
}
