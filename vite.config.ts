import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

function googleVerificationPlugin(): Plugin {
  let token: string | undefined
  return {
    name: 'daypulse-google-verification',
    configResolved(config) {
      const env = loadEnv(config.mode, config.root, 'VITE_')
      token = env.VITE_GOOGLE_SITE_VERIFICATION?.trim()
    },
    transformIndexHtml(html) {
      if (!token) return html
      return html.replace(
        '</head>',
        `    <meta name="google-site-verification" content="${token.replace(/"/g, '&quot;')}" />\n  </head>`
      )
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), googleVerificationPlugin()],
})
