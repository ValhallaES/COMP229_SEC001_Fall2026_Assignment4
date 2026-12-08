import { defineConfig } from 'cypress'

export default defineConfig({
  projectId: 'ijsdy9',
  video: true,
  defaultCommandTimeout: 15000,
  e2e: {
    baseUrl: 'https://erlin-portfolio.onrender.com',
    supportFile: false,
  },
})
