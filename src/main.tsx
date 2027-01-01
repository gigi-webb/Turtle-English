import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { faviconIco, favicon32, favicon192, favicon180 } from '@/assets/faviconData'

function setFavicons() {
  const head = document.head
  const links: { rel: string; type?: string; sizes?: string; href: string }[] = [
    { rel: 'icon', type: 'image/x-icon', href: faviconIco },
    { rel: 'icon', type: 'image/png', sizes: '32x32', href: favicon32 },
    { rel: 'icon', type: 'image/png', sizes: '192x192', href: favicon192 },
    { rel: 'apple-touch-icon', sizes: '180x180', href: favicon180 },
  ]
  links.forEach(({ rel, type, sizes, href }) => {
    const link = document.createElement('link')
    link.rel = rel
    if (type) link.type = type
    if (sizes) link.setAttribute('sizes', sizes)
    link.href = href
    head.appendChild(link)
  })
}
setFavicons()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
