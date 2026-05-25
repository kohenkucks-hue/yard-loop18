export const dynamic = 'force-dynamic'
import './style.css'
import { getContent } from './lib/content'
import { StyleInjector } from './components/Shell'

export async function generateMetadata() {
  try {
    const c = await getContent()
    if (c?.seo) return { title: c.seo.title, description: c.seo.description, icons: { icon: '/favicon.png', apple: '/yard-loop-icon.png' } }
  } catch {}
  return {
    title: 'Yard Loop | One Plan. All Year. Total Peace of Mind.',
    description: 'Managed exterior home maintenance subscriptions for Omaha and Council Bluffs homeowners.',
    icons: { icon: '/favicon.png', apple: '/yard-loop-icon.png' },
  }
}

export default async function RootLayout({ children }) {
  const content = await getContent()
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.png" />
        <link rel="apple-touch-icon" href="/yard-loop-icon.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700;800;900&family=DM+Sans:ital,wght@0,400;0,500;0,600;1,400&display=swap" rel="stylesheet" />
      </head>
      <body><StyleInjector c={content} />{children}</body>
    </html>
  )
}
