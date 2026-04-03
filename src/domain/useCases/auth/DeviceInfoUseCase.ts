import { DeviceInfoResponse, IAuthRepository, LoginResponse } from '../../repositories/IAuthRepository';

export class DeviceInfoUseCase {
  constructor(private readonly authRepository: IAuthRepository) { }

  async execute(): Promise<DeviceInfoResponse> {
    return await this.authRepository.userDeviceInfo();
  }
} 