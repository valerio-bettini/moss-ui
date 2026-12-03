import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    include: ['src/**/*.test.ts', 'src/**/*.test.tsx', 'playground/**/*.test.ts', 'scripts/**/*.test.ts'],
    environment: 'node',
  },
})
