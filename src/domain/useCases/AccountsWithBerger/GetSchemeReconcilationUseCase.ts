import {SchemeReconcilationRepository} from '../../../infrastructure/repositories/AccountsWithBerger/SchemeReconcilationRepository';
import {
  IGetSchemeReconcilationParams,
  ISchemeReconcilationRepository,
} from '../../repositories/ISchemeReconcilationRepository';

export class GetSchemeReconcilationUseCase {
  private readonly schemeReconcilationRepository: ISchemeReconcilationRepository;

  constructor(schemeReconcilationRepository: ISchemeReconcilationRepository) {
    this.schemeReconcilationRepository = schemeReconcilationRepository;
  }

  async execute(params: IGetSchemeReconcilationParams): Promise<any> {
    return this.schemeReconcilationRepository.GetSchemeReconcilation_Vr1(
      params,
    );
  }
}
