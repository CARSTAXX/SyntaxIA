import {
  defineConfig,
  minimal2023Preset as preset,
} from '@vite-pwa/assets-generator/config'
 
// Fondo de los íconos maskable y Apple = theme_color de su app
const fondo = { background: '#5b3a29' }
 
export default defineConfig({
  headLinkOptions: { preset: '2023' },
  preset: {
    ...preset,
    maskable: { ...preset.maskable, resizeOptions: fondo },
    apple: { ...preset.apple, resizeOptions: fondo },
  },
  images: ['public/logo.svg'],
})
