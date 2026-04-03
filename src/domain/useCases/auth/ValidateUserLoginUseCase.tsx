import { IAuthRepository } from '../../repositories/IAuthRepository';

export class ValidateUserLoginUseCase {
    constructor(private readonly authRepository: IAuthRepository) { }

    async execute(credentials: any): Promise<any> {
        return await this.authRepository.userLogin(credentials);
    }
} 