// Reexport the native module. On web, it will be resolved to ExpoDeviceUniqueIdModule.web.ts
// and on native platforms to ExpoDeviceUniqueIdModule.ts
export { default } from './ExpoDeviceUniqueIdModule';
export { default as ExpoDeviceUniqueIdView } from './ExpoDeviceUniqueIdView';
export * from  './ExpoDeviceUniqueId.types';
