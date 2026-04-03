import {IDNStatement194RRepository} from '../../repositories/IDNStatement194RRepository';
import {IGetDNDetailsParams} from '../../repositories/IDNStatement194RRepository';
import {DNDetailsResponse} from '../../entities/AccountsWithBerger/DNDetailsResponse.entities';

export class GetDNDetailsUseCase {
  constructor(private readonly repository: IDNStatement194RRepository) {
    this.repository = repository;
  }

  async execute(params: IGetDNDetailsParams): Promise<DNDetailsResponse> {
    return this.repository.getDNDetails(params);
  }
}
