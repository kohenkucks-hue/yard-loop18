import Link from 'next/link'
import { publicPages, isVisible } from '../lib/content'


export function StyleInjector({ c }) {
  const b = c?.brand || {}
  const bg = c?.bgColors || {}
  const ts = c?.textStyles || {}
  const hFont = b.headingFont || 'Outfit'
  const bFont = b.bodyFont || 'DM Sans'
  const allFonts = [...new Set([hFont, bFont, ...Object.values(ts).map(s=>s.font).filter(Boolean)])]
  const googleUrl = 'https://fonts.googleapis.com/css2?family=' +
    allFonts.map(f => f.replace(/ /g, '+') + ':wght@400;500;600;700;800;900').join('&family=') + '&display=swap'

  // Build CSS vars from brand colors
  const vars = [
    b.primary    && `--navy:${b.primary}`,
    b.green      && `--green:${b.green}`,
    b.lime       && `--lime:${b.lime}`,
    b.gold       && `--gold:${b.gold}`,
    b.cream      && `--cream:${b.cream}`,
    b.ink        && `--ink:${b.ink}`,
    `--fontHeading:'${hFont}'`,
    `--fontBody:'${bFont}'`,
    b.textHeading   && `--colorHeading:${b.textHeading}`,
    b.textBody      && `--colorBody:${b.textBody}`,
    b.textMuted     && `--colorMuted:${b.textMuted}`,
    b.textOnDark    && `--colorOnDark:${b.textOnDark}`,
    b.textSubOnDark && `--colorSubOnDark:${b.textSubOnDark}`,
  ].filter(Boolean).join(';')

  // Build per-field text style overrides
  const fieldStyles = Object.entries(ts).map(([key, s]) => {
    if(!s || (!s.color && !s.font && !s.size)) return ''
    // We use data attributes on elements to target them, but since we can not easily
    // do that without editing every page, we generate CSS custom props as fallback
    return ''
  }).join('')

  // Background overrides
  const bgCSS = [
    bg.hero       && `.hero{background:${bg.hero}!important}`,
    bg.pain       && `.pain{background:${bg.pain}!important}`,
    bg.split      && `.split{background:${bg.split}!important}`,
    bg.band       && `.band{background:${bg.band}!important}`,
    bg.pointPricing && `.section.muted{background:${bg.pointPricing}!important}`,
    bg.services   && `.section:not(.pain):not(.split):not(.muted):not(.pricingBlock){background:${bg.services}}`,
    bg.pricing    && `.pricingBlock{background:${bg.pricing}!important}`,
    bg.testimonials && `.testimonials{background:${bg.testimonials}!important}`,
    bg.finalCta   && `.offer,.finalCta{background:${bg.finalCta}!important}`,
    bg.nav        && `.nav{background:${bg.nav}!important}`,
    bg.footer     && `footer{background:${bg.footer}!important}`,
    bg.pageHero   && `.pageHero,.contractorHero{background:${bg.pageHero}!important}`,
    bg.cards      && `.card,.feature,.mini{background:${bg.cards}!important}`,
    bg.alert      && `.alert{background:${bg.alert}!important}`,
    bg.contactForm && `.contactForm{background:${bg.contactForm}!important}`,
    bg.gallery    && `.gallerySection{background:${bg.gallery}!important}`,
    bg.estimator  && `.estimatorGrid{background:${bg.estimator}!important}`,
  ].filter(Boolean).join('\n')

  return <>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
    <link href={googleUrl} rel="stylesheet" />
    <style>{`:root{${vars}}
      h1,h2,h3,h4,h5,h6{font-family:var(--fontHeading,'Outfit'),ui-sans-serif,sans-serif;color:var(--colorHeading,var(--navy,#071a2f))}
      b,strong,.eyebrow{font-family:var(--fontHeading,'Outfit'),ui-sans-serif,sans-serif}
      body{font-family:var(--fontBody,'DM Sans'),ui-sans-serif,sans-serif}
      .subhead,.lead,.feature p,.card p,.faqItem p,.pricingBlock p,.baCaption,.galleryCaption p{color:var(--colorBody,#1e3a4f)}
      .brand small,.baLabel,.formNote{color:var(--colorMuted,#3a5266)}
      .band h1,.band h2,.pageHero h1,.offer h2,.finalCta h2{color:var(--colorOnDark,#ffffff)!important}
      .band p,.steps p,.pageHero p,.offer p,.finalCta p{color:var(--colorSubOnDark,#d4eaf8)!important}
      ${bgCSS}
    `}</style>
  </>
}


export function arr(x){ return Array.isArray(x) ? x : [] }
export function money(n){ return `$${Number(n || 0).toLocaleString()}` }
export function phoneHref(phone=''){ return 'tel:' + String(phone).replace(/[^0-9+]/g,'') }

export function Img({ src, label, className='' }){
  if(src) return <img className={className} src={src} alt={label || ''} loading="lazy" />
  return <div className={`imgPh ${className}`}>{label || 'Add image in admin'}</div>
}

export function SiteNav({ c }){
  const links = publicPages(c)
  return <>
    {c.alertEnabled !== false && c.alert && <div className="alert">{c.alert}</div>}
    <header className="nav">
      <Link className="brand" href="/">
        <div className={`logoMark ${c.brand.logoImage?'withLogo':''}`}>{c.brand.logoImage ? <img src={c.brand.logoImage} alt={c.brand.name}/> : c.brand.logoText}</div>
        <span><b>{c.brand.name}</b><small>{c.brand.tagline}</small></span>
      </Link>
      <nav className="navLinks">
        {links.slice(0,6).map(l => <Link href={l.href} key={l.key}>{l.label}</Link>)}
        <Link className="pill" href={isVisible(c,'estimate') ? '/estimate' : '/contact'}>Get Quote</Link>
      </nav>
    </header>
  </>
}

export function SiteFooter({ c }){
  const links = publicPages(c)
  return <footer>
    <div className="footerGrid">
      <div className="footerBrand">
        <div className="footerLogo"><div className={`footerLogoMark ${c.brand.logoImage?'withLogo':''}`}>{c.brand.logoImage ? <img src={c.brand.logoImage} alt={c.brand.name}/> : c.brand.logoText}</div><b>{c.brand.name}</b></div>
        <p>{c.brand.tagline}</p>
        <div className="footerContact"><a href={phoneHref(c.brand.phone)}>{c.brand.phone}</a><a href={`mailto:${c.brand.email}`}>{c.brand.email}</a>{c.brand.domain&&<a href={c.brand.domain.startsWith('http')?c.brand.domain:`https://${c.brand.domain}`} target="_blank" rel="noreferrer">{c.brand.domain.replace(/^https?:\/\//,'')}</a>}</div>
      </div>
      <div className="footerCol"><h4>Pages</h4>{links.slice(0,8).map(l => <Link href={l.href} key={l.key}>{l.label}</Link>)}{isVisible(c,'legal') && <Link href="/legal">Legal</Link>}</div>
      <div className="footerCol"><h4>Get Started</h4>{isVisible(c,'estimate') && <Link href="/estimate">Build Estimate</Link>}<Link href="/contact">Contact Yard Loop</Link><a href={phoneHref(c.brand.phone)}>Call Us</a>{c.googleReviewUrl && <a href={c.googleReviewUrl} target="_blank" rel="noreferrer">⭐ Leave a Google Review</a>}{(c.socialLinks||[]).filter(x=>x.enabled&&x.url).map(x=><a key={x.label} href={x.url.startsWith('http')?x.url:`https://${x.url}`} target="_blank" rel="noreferrer">{x.label}</a>)}</div>
    </div>
    <div className="footerBottom"><span>© {new Date().getFullYear()} {c.brand.name}. All rights reserved.</span><span>{c.brand.domain}</span></div>
  </footer>
}

export function FinalCta({ c }){
  return <section className="offer">{c.brand?.logoImage && <img className="ctaLogo" src={c.brand.logoImage} alt={c.brand.name}/>}<p className="eyebrow light">Next step</p><h2>{c.finalCta?.headline}</h2><p>{c.finalCta?.text}</p><Link className="btn" href="/estimate">{c.finalCta?.button}</Link></section>
}

export function HiddenPage(){
  return <main style={{padding:'80px 7vw',fontFamily:'system-ui'}}><h1>Page not active</h1><p>This Yard Loop module is currently hidden.</p></main>
}
