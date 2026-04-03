import { IDeviceInfoRepository, DeviceInfo } from '../../repositories/IDeviceInfoRepository';

export class GetStoredDeviceInfoUseCase {
  constructor(private deviceInfoRepository: IDeviceInfoRepository) {}

  async execute(): Promise<DeviceInfo | null> {
    return await this.deviceInfoRepository.getStoredDeviceInfo();
  }
} 