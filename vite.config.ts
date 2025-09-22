import legacy from '@vitejs/plugin-legacy'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
  //  mkcert(),
    react(),
    legacy(),
   // basicSsl()
  ],
  // server: { https: true,
  //   port: 8100, // Optionally specify the port you want to use
  //   host: 'localhost', // You can specify the host if needed },
  // }
  server: { hmr: true, port: 8100, host: 'localhost' },
})
