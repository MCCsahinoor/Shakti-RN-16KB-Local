import { CheckSessionAndMsgCount, CheckSessionAndMsgCountResponse, IAuthRepository } from '../../repositories/IAuthRepository';

export class CheckSessionUseCase {
    constructor(private readonly authRepository: IAuthRepository) { }

    async execute(credentials: CheckSessionAndMsgCount): Promise<CheckSessionAndMsgCountResponse> {
        return await this.authRepository.checkSessionAndMsgCount(credentials);
    }
} 