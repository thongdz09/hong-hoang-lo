import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.thongdz09.honghoanglo',
  appName: 'Hồng Hoang Lộ',
  webDir: 'dist',
  bundledWebRuntime: false,
  android: { allowMixedContent: false, captureInput: true, webContentsDebuggingEnabled: false }
};

export default config;
