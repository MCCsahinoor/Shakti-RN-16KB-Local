import { IAuthRepository } from '../../../repositories/IAuthRepository';

export class StoreUserTokenUseCase {
    constructor(private readonly authRepository: IAuthRepository) { }

    execute(userToken: string) {
        return this.authRepository.storeUserToken(userToken);
    }
} 