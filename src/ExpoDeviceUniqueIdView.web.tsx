import * as React from 'react';

import { ExpoDeviceUniqueIdViewProps } from './ExpoDeviceUniqueId.types';

export default function ExpoDeviceUniqueIdView(props: ExpoDeviceUniqueIdViewProps) {
  return (
    <div>
      <iframe
        style={{ flex: 1 }}
        src={props.url}
        onLoad={() => props.onLoad({ nativeEvent: { url: props.url } })}
      />
    </div>
  );
}
