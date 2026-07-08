import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.executivefunction.engine',
  appName: 'Executive Function Engine',
  webDir: 'dist',
  plugins: {
GoogleAuth: {
      scopes: ['profile', 'email'],
      serverClientId: "807504069422-hrjo5br3oodlefsuhfo4r2m32bcf2jsi.apps.googleusercontent.com",
      clientId: "807504069422-hrjo5br3oodlefsuhfo4r2m32bcf2jsi.apps.googleusercontent.com",
      forceCodeForRefreshToken: true
    },
  },
};

export default config;
