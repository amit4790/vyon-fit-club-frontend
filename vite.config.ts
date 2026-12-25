/// <reference types="vitest/config" />
import { defineConfig, type IndexHtmlTransformResult, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

/** Must match `Hero.tsx` responsive hero (`srcSet` + `sizes`). */
const HERO_LCP_SIZES = '100vw'
const HERO_LCP_WIDTHS = {
  small: 960,
  large: 1536,
} as const

function assetPublicUrl(base: string, fileName: string): string {
  const path = fileName.startsWith('/') ? fileName.slice(1) : fileName
  if (!base || base === '/') {
    return `/${path}`
  }
  const normalizedBase = base.endsWith('/') ? base.slice(0, -1) : base
  return `${normalizedBase}/${path}`
}

function heroLcpPreload(): Plugin {
  let appBase = '/'

  return {
    name: 'hero-lcp-preload',
    apply: 'build',
    configResolved(config) {
      appBase = config.base
    },
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx): IndexHtmlTransformResult {
        if (!ctx.bundle) {
          return html
        }

        let smallHeroPath: string | undefined
        let largeHeroPath: string | undefined

        for (const item of Object.values(ctx.bundle)) {
          if (item.type !== 'asset') {
            continue
          }
          if (item.fileName.includes('hero-interior-960w')) {
            smallHeroPath = item.fileName
          } else if (
            item.fileName.includes('hero-interior') &&
            !item.fileName.includes('960w')
          ) {
            largeHeroPath = item.fileName
          }
        }

        if (!smallHeroPath || !largeHeroPath) {
          return html
        }

        const smallUrl = assetPublicUrl(appBase, smallHeroPath)
        const largeUrl = assetPublicUrl(appBase, largeHeroPath)
        const imageSrcSet = `${smallUrl} ${HERO_LCP_WIDTHS.small}w, ${largeUrl} ${HERO_LCP_WIDTHS.large}w`

        return {
          html,
          tags: [
            {
              tag: 'link',
              injectTo: 'head-prepend',
              attrs: {
                rel: 'preload',
                as: 'image',
                type: 'image/webp',
                imagesrcset: imageSrcSet,
                imagesizes: HERO_LCP_SIZES,
                fetchpriority: 'high',
              },
            },
          ],
        }
      },
    },
  }
}

export default defineConfig({
  plugins: [react(), heroLcpPreload()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.w5.test.{ts,tsx}'],
  },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
    },
  },
})
