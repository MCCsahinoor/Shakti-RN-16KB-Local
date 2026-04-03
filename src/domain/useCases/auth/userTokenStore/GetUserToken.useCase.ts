import { IAuthRepository } from '../../../repositories/IAuthRepository';

export class GetUserTokenUseCase {
    constructor(private readonly authRepository: IAuthRepository) { }

    execute() {
        return this.authRepository.getUserToken();
    }
} 