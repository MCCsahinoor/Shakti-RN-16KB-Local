
import { IDashboardRepository, IPayUOnboardingURLCredentials, IPayUOnboardingURLData } from '../../repositories/IDashboardRepository';


export class PayUOnboardingURLUseCase {
    constructor(private readonly payUOnboardingURL: IDashboardRepository) { }
    async execute(data: IPayUOnboardingURLCredentials): Promise<IPayUOnboardingURLData> {
        return await this.payUOnboardingURL.GetPayUOnboardingURL(data);
    }
}
