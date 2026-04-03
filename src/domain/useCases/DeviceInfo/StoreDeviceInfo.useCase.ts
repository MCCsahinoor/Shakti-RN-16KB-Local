import { IDeviceInfoRepository } from '../../repositories/IdeviceInfoRepository';

export class StoreDeviceInfoUseCase {
  constructor(private readonly deviceInfoRepository: IDeviceInfoRepository) {}

  execute() {
    return this.deviceInfoRepository.storeDeviceInfo();
  }
} 