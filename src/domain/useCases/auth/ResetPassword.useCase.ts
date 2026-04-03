import { IAuthRepository, I_ResetPasswordResponse } from '../../repositories/IAuthRepository';

export class ResetPasswordUseCase {
    constructor(private readonly authRepository: IAuthRepository) { }

    async execute(credentials: any): Promise<I_ResetPasswordResponse> {
        return await this.authRepository.resetPassword(credentials);
    }
} 