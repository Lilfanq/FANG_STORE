const routes = [
  '/',
  '/featured',
  '/collections',
  '/mens',
  '/womens',
  '/products',
  '/products/collection-nine-menswear',
  '/products/collection-nine-womenswear',
  '/collection-nine-menswear',
  '/collection-nine-womenswear',
  '/cart',
  '/admin'
]

export async function getServerSideProps({ res }) {
  const baseUrl = process.env.APP_BASE_URL || 'http://localhost:3000'
  const now = new Date().toISOString()
  const entries = routes
    .map((route) => {
      return `<url><loc>${baseUrl}${route}</loc><lastmod>${now}</lastmod></url>`
    })
    .join('')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>`

  res.setHeader('Content-Type', 'text/xml')
  res.write(xml)
  res.end()
  return { props: {} }
}

export default function Sitemap() {
  return null
}
