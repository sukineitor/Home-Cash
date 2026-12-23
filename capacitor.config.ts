import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.homecash.app',
  appName: 'Home Cash',
  webDir: 'dist-app',
  backgroundColor: '#030e2c',
  plugins: {
    SystemBars: { insetsHandling: 'native', style: 'DARK' },
  },
};

export default config;
