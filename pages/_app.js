import '../styles/globals.css'
import Head from 'next/head'
import Header from '../components/Header'
import AuthPopup from '../components/AuthPopup'
import AIChatbox from '../components/AIChatbox'
import { CartProvider } from '../context/CartContext'
import { CurrencyProvider } from '../context/CurrencyContext'
import { useEffect } from 'react'

const BASE_PATH = '/FANG_STORE'

function applyGitHubPagesAssetPaths() {
  if (typeof window === 'undefined') return

  document.querySelectorAll('img[src], source[src], video[poster]').forEach((element) => {
    const attribute = element.tagName === 'VIDEO' ? 'poster' : 'src'
    const value = element.getAttribute(attribute)
    if (value && value.startsWith('/') && !value.startsWith(`${BASE_PATH}/`) && !value.startsWith('//')) {
      element.setAttribute(attribute, `${BASE_PATH}${value}`)
    }
  })
}

export default function MyApp({ Component, pageProps }) {
  useEffect(() => {
    applyGitHubPagesAssetPaths()
    const observer = new MutationObserver(applyGitHubPagesAssetPaths)
    observer.observe(document.body, { childList: true, subtree: true, attributes: true })
    return () => observer.disconnect()
  }, [])

  return (
    <CurrencyProvider>
      <CartProvider>
        <Head>
          <title>FANG - Hip Hop Streetwear</title>
          <meta
            name="description"
            content="FANG streetwear store: dark, magnetic hip-hop fashion collections with premium checkout experience."
          />
          <meta name="robots" content="index,follow" />
          <meta property="og:title" content="FANG Streetwear" />
          <meta
            property="og:description"
            content="Discover Collection Nine menswear and womenswear with premium shopping experience."
          />
        </Head>
        <Header />
        <Component {...pageProps} />
        <AuthPopup />
        <AIChatbox />
      </CartProvider>
    </CurrencyProvider>
  )
}
