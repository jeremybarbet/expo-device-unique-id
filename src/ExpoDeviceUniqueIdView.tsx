import { requireNativeView } from 'expo';
import * as React from 'react';

import { ExpoDeviceUniqueIdViewProps } from './ExpoDeviceUniqueId.types';

const NativeView: React.ComponentType<ExpoDeviceUniqueIdViewProps> =
  requireNativeView('ExpoDeviceUniqueId');

export default function ExpoDeviceUniqueIdView(props: ExpoDeviceUniqueIdViewProps) {
  return <NativeView {...props} />;
}
