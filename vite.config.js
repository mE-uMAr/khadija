import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// relative base, so the build works from any host or sub-folder
export default defineConfig({ plugins: [react()], base: './' })
