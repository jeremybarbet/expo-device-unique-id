import { NativeModule, requireNativeModule } from 'expo';

declare class ExpoDeviceUniqueIdModule extends NativeModule {
  getDuid(): string;
}

const ExpoDeviceUniqueId = requireNativeModule<ExpoDeviceUniqueIdModule>('ExpoDeviceUniqueId');

export const getDuid = ExpoDeviceUniqueId.getDuid;
