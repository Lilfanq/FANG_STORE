import '../styles/globals.css'
import Head from 'next/head'
import Header from '../components/Header'
import AuthPopup from '../components/AuthPopup'
import AIChatbox from '../components/AIChatbox'
import { CartProvider } from '../context/CartContext'
import { CurrencyProvider } from '../context/CurrencyContext'

export default function MyApp({ Component, pageProps }) {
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
