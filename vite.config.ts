import { createHash } from 'node:crypto'
import { fileURLToPath, URL } from 'node:url'

import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react-swc'
import { defineConfig, type Plugin } from 'vite'

function contentSecurityPolicy(): Plugin {
  return {
    name: 'content-security-policy',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        // Browsers read every line break as \n, so a page saved on Windows has to be hashed that way too.
        const source = html.replaceAll('\r\n', '\n')
        const inlineScripts = [...source.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(
          (match) =>
            `'sha256-${createHash('sha256')
              .update(match[1] ?? '')
              .digest('base64')}'`,
        )
        const policy = [
          "default-src 'self'",
          ["script-src 'self'", ...inlineScripts].join(' '),
          "style-src 'self'",
          "img-src 'self' data:",
          "font-src 'self'",
          "connect-src 'self'",
          "object-src 'none'",
          "base-uri 'self'",
          "form-action 'none'",
        ].join('; ')
        return [
          {
            tag: 'meta',
            attrs: { 'http-equiv': 'Content-Security-Policy', content: policy },
            injectTo: 'head-prepend',
          },
        ]
      },
    },
  }
}

const SITE_ORIGIN = 'https://jaimegpm.github.io'

function absoluteSocialImage(): Plugin {
  return {
    name: 'absolute-social-image',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler: (html) => html.replace(/(<meta\s+property="og:image"\s+content=")(?!https?:)/, `$1${SITE_ORIGIN}`),
    },
  }
}

export default defineConfig({
  base: '/Portfolio/',
  plugins: [react(), tailwindcss(), absoluteSocialImage(), contentSecurityPolicy()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  build: {
    target: 'es2022',
    sourcemap: false,
  },
})
