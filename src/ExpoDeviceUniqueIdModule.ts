import { NativeModule, requireNativeModule } from 'expo';

import { ExpoDeviceUniqueIdModuleEvents } from './ExpoDeviceUniqueId.types';

declare class ExpoDeviceUniqueIdModule extends NativeModule<ExpoDeviceUniqueIdModuleEvents> {
  PI: number;
  hello(): string;
  setValueAsync(value: string): Promise<void>;
}

// This call loads the native module object from the JSI.
export default requireNativeModule<ExpoDeviceUniqueIdModule>('ExpoDeviceUniqueId');
