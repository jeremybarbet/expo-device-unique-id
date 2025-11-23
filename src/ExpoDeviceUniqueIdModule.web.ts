import { registerWebModule, NativeModule } from 'expo';

import { ExpoDeviceUniqueIdModuleEvents } from './ExpoDeviceUniqueId.types';

class ExpoDeviceUniqueIdModule extends NativeModule<ExpoDeviceUniqueIdModuleEvents> {
  PI = Math.PI;
  async setValueAsync(value: string): Promise<void> {
    this.emit('onChange', { value });
  }
  hello() {
    return 'Hello world! 👋';
  }
}

export default registerWebModule(ExpoDeviceUniqueIdModule, 'ExpoDeviceUniqueIdModule');
