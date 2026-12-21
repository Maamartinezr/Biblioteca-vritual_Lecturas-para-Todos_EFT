import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import istanbul from 'vite-plugin-istanbul';

export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    tailwindcss(),
    ...(mode === 'coverage'
      ? [
          istanbul({
            include: ['src/**/*'],
            exclude: ['src/mocks/server.js'],
            extension: ['.js', '.jsx'],
          }),
        ]
      : []),
  ],
  build: { sourcemap: mode === 'coverage' },
  server: {
    watch: { ignored: ['**/coverage/**', '**/.nyc_output/**', '**/docs/**', '**/cypress/**'] },
  },
}));
