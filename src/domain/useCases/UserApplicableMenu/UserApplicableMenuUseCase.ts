import {IUserApplicableMenuRepository} from '../../repositories/IUserApplicableMenuRepository';

export class UserApplicableMenuUseCase {
  constructor(
    private readonly userApplicableMenuRepository: IUserApplicableMenuRepository,
  ) {}

  async execute(credentials: any) {
    return this.userApplicableMenuRepository.getUserApplicableMenu(credentials);
  }
}
