export interface DeviceInfo {
    version: string;
    buildNumber: string;
    brand: string;
    platformVersion: string;
    platformOS: string;
    model: string;
    uuid: string;
    deviceName: string;
    manufacturer: string;
    androidVersion: string;
}

export interface IDeviceInfoRepository {
    storeDeviceInfo(): Promise<boolean>;
    getStoredDeviceInfo(): Promise<DeviceInfo | null>;
}
