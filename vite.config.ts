import { defineConfig } from '@tanstack/start/config'

export default defineConfig({
  start: {
    server: {
      preset: 'netlify'
    }
  }
})
