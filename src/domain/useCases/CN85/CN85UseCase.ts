import {
  ICN85Repository,
  IDistributorCN85Params,
} from '../../repositories/ICN85Repository';

interface CN85Result {
  result: any[];
  isValid: boolean;
}

export class CN85UseCase {
  constructor(private readonly cn85Repository: ICN85Repository) {}

  async execute(params: IDistributorCN85Params): Promise<CN85Result> {
    const result = await this.cn85Repository.getDistributorCN85Data(params);
    return result;
  }
}
