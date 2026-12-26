// @ts-check
import { defineConfig, fontProviders } from 'astro/config'

import cloudflare from '@astrojs/cloudflare'

// https://astro.build/config
export default defineConfig({
  adapter: cloudflare(),
  fonts: [{
    provider: fontProviders.local(),
    name: "Hack",
    cssVariable: "--font-hack",
    options: {
      variants: [{
        src: ['./src/assets/fonts/Hack/Hack-Regular.ttf'],
        weight: 'normal',
        style: 'normal'
      }]
    }
  }]
})
