import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true,
    // This is the magic line that fixes your error:
    allowedHosts: true, 
    hmr: {
      protocol: 'wss',
      clientPort: 443,
    },
  },
});