import { DeviceInfoResponse, I_DeleteDeviceRegistrationResponse, IAuthRepository, LoginResponse } from '../../repositories/IAuthRepository';

export class DeleteDeviceRegistrationUseCase {
    constructor(private readonly authRepository: IAuthRepository) { }

    async execute(): Promise<I_DeleteDeviceRegistrationResponse> {
        return await this.authRepository.deleteDeviceRegistration();
    }
} 