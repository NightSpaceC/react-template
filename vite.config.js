import { defineConfig } from 'vite';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import babel from '@rolldown/plugin-babel';

export default defineConfig({
  base: './',
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
  ],
  resolve: {
    extensions: [],
  },
  html: {
    cspNonce: '{{ nonce }}',
  },
  json: {
    stringify: false,
  },
  clearScreen: false,

  server: {
    forwardConsole: false,
  },

  build: {
    sourcemap: true,
  },
});
