export async function getServerSideProps({ res }) {
  const baseUrl = process.env.APP_BASE_URL || 'http://localhost:3000'
  const content = `User-agent: *\nAllow: /\nSitemap: ${baseUrl}/sitemap.xml\n`
  res.setHeader('Content-Type', 'text/plain')
  res.write(content)
  res.end()
  return { props: {} }
}

export default function Robots() {
  return null
}
