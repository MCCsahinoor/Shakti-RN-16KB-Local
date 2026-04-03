import { Platform } from 'react-native';
import DeviceInfo from 'react-native-device-info';
import LocalStorageHelper from '../../adopter/localStorage/LocalStorageHelper';

export class DeviceInformation {
  private async collectDeviceInfo() {
    const [
      deviceName,
      manufacturer,
      uuid,
    ] = await Promise.all([
      DeviceInfo.getDeviceName(),
      DeviceInfo.getManufacturer(),
      DeviceInfo.getUniqueId(),
    ]);

    const deviceData = {
      version: DeviceInfo.getVersion(),
      buildNumber: DeviceInfo.getBuildNumber(),
      brand: DeviceInfo.getBrand(),
      platformVersion: Platform.Version,
      platformOS: Platform.OS,
      model: DeviceInfo.getModel(),
      uuid, // Proper UUID fetched and assigned here
      deviceName,
      manufacturer,
      androidVersion: DeviceInfo.getSystemVersion(),
    }; 
    return deviceData;
  }

  public async storeDeviceInfo(): Promise<boolean> {
    try {
      const deviceData = await this.collectDeviceInfo(); 
      await LocalStorageHelper.set('deviceInfo', deviceData); // Ensure await here if LocalStorageHelper.set returns a Promise
      return true;
    } catch (error) {
      console.error('Error storing device info:', error);
      return false;
    }
  }

  public async getStoredDeviceInfo(): Promise<any | null> {
    try {
      const deviceInfo = await LocalStorageHelper.get('deviceInfo', 'object');
      return deviceInfo;
    } catch (error) {
      console.error('Error getting stored device info:', error);
      return null;
    }
  }
}
