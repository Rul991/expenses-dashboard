import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import { resolve } from 'path'

export default defineConfig({
    build: {
        outDir: './dist/'
    },
    plugins: [react()],
    server: {
        host: '0.0.0.0'
    },
    resolve: {
        alias: {
            '@styles': resolve(__dirname, './src/styles')
        }
    }
})
