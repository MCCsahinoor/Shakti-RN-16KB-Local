import { IAuthRepository } from '../../../repositories/IAuthRepository';

export class ClearUserTokenUseCase {
    constructor(private readonly authRepository: IAuthRepository) { }

    execute() {
        return this.authRepository.clearUserToken();
    }
} 