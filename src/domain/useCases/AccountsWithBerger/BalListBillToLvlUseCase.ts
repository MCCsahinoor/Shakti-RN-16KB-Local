import {
  IClosingConfirmationRepository,
  IGetBalListBillToLvlParams,
} from '../../repositories/IClosingConfirmationRepository';

export interface IBalListBillToLvlUseCase {
  execute(params: IGetBalListBillToLvlParams): Promise<any>;
}

export class BalListBillToLvlUseCase implements IBalListBillToLvlUseCase {
  constructor(
    private readonly closingConfirmationRepository: IClosingConfirmationRepository,
  ) {
    this.closingConfirmationRepository = closingConfirmationRepository;
  }

  async execute(params: IGetBalListBillToLvlParams): Promise<any> {
    return this.closingConfirmationRepository.getBalListBillToLvl(params);
  }
}
