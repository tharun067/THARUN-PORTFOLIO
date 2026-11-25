import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'copy-resume-to-dist',
      apply: 'build',
      closeBundle() {
        copyFileSync(
          resolve(root, 'tharun_chava_resume.pdf'),
          resolve(root, 'dist', 'tharun_chava_resume.pdf')
        )
      },
    },
  ],
})
