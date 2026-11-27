'use client'

import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react'
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Leaf,
  Mail,
  MapPin,
  Menu,
  Minus,
  Phone,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Sprout,
  Star,
  Store,
  Truck,
  X,
} from 'lucide-react'
import { BrandMark } from '@/components/brand-mark'
import { StorefrontIllustration } from '@/components/storefront-illustration'
import { BrandWordmark, RsOrganicWordmark, RootsToSoulWordmark, BotanicalStarO, BotanicalSproutChar } from '@/components/brand-wordmark'
import { BotanicalHeading, BotanicalSoul, BotanicalNature, BotanicalOrganic } from '@/components/botanical-heading'
import { cn } from '@/lib/utils'
import {
  collections,
  desktopHeroVideo,
  heroPoster,
  mobileHeroVideo,
  testimonials,
  type CartLine,
  type StoreProduct,
  type StoreSettings,
  type Testimonial,
  type WholesaleLead,
} from '@/lib/store-data'

export function formatINR(value: number) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value)
}

function whatsappDigits(number: string) {
  const digits = number.replace(/\D/g, '')
  return digits.length === 10 ? `91${digits}` : digits
}

function formatIndianPhone(number: string) {
  const digits = number.replace(/\D/g, '')
  const national = digits.startsWith('91') && digits.length === 12 ? digits.slice(2) : digits
  return national.length === 10 ? `+91 ${national.slice(0, 5)} ${national.slice(5)}` : number
}

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm5.78 14.07c-.24.68-1.41 1.26-1.95 1.34-.51.08-1.18.11-1.9-.12-.44-.14-1.01-.33-1.74-.65-3.08-1.33-5.09-4.42-5.24-4.63-.16-.2-1.25-1.66-1.25-3.17s.78-2.25 1.06-2.56c.28-.31.61-.39.81-.39.2 0 .41 0 .59.01.19.01.44-.07.69.52.25.61.85 2.07.92 2.23.08.15.13.33.03.53-.1.2-.15.33-.3.51-.15.18-.32.4-.46.54-.15.15-.31.32-.13.63.18.31.79 1.3 1.7 2.11 1.17 1.04 2.15 1.36 2.46 1.51.31.15.49.13.67-.08.19-.2.8-1.07 1.01-1.44.21-.37.42-.31.71-.2.29.11 1.84.87 2.16 1.02.32.16.53.24.61.37.08.13.08.77-.16 1.45z" />
    </svg>
  )
}

export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5.5" ry="5.5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

export function DialogShell({
  open,
  onClose,
  children,
  className = '',
  label,
}: {
  open: boolean
  onClose: () => void
  children: ReactNode
  className?: string
  label: string
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) {
      dialog.showModal()
      document.body.classList.add('modal-open')
    }
    if (!open && dialog.open) {
      dialog.close()
      document.body.classList.remove('modal-open')
    }
    return () => {
      document.body.classList.remove('modal-open')
    }
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      className={cn('dialog-shell', className)}
      aria-label={label}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      {children}
    </dialog>
  )
}

export function SiteHeader({
  announcement,
  cartCount,
  phone = '9491727337',
  whatsapp = '9491727337',
  onOpenBag,
}: {
  announcement: string
  cartCount: number
  phone?: string
  whatsapp?: string
  onOpenBag: () => void
}) {
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    ['Collections', '#collections'],
    ['Shop All', '#shop'],
    ['Our Story', '#story'],
    ['Patron Reviews', '#reviews'],
  ]

  const waDigits = whatsappDigits(whatsapp)
  const phoneDigits = whatsappDigits(phone)
  const formattedPhone = formatIndianPhone(phone)

  return (
    <>
      <header
        className={cn(
          'site-header site-header--transparent',
          menuOpen && 'site-header--open'
        )}
        id="top"
      >
        <div className="site-header__inner">
          <BrandMark />
          <nav className={cn('main-nav', menuOpen && 'main-nav--open')} aria-label="Main navigation">
            {links.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
            <div className="mobile-nav-actions">
              <a
                href={`https://wa.me/${waDigits}?text=${encodeURIComponent('Hello Roots to Soul Organic, I would like guidance on choosing the right herbal ritual.')}`}
                target="_blank"
                rel="noreferrer"
                className={cn('header-action-pill', 'header-action-pill--whatsapp')}
                onClick={() => setMenuOpen(false)}
              >
                <WhatsAppIcon className="header-action-pill__icon" />
                <span>WhatsApp</span>
              </a>
              <a
                href={`tel:+${phoneDigits}`}
                className={cn('header-action-pill', 'header-action-pill--call')}
                onClick={() => setMenuOpen(false)}
              >
                <Phone className="header-action-pill__icon" aria-hidden="true" />
                <span>{formattedPhone}</span>
              </a>
            </div>
          </nav>
          <div className="header-actions">
            {/* WhatsApp Quick Action Pill */}
            <a
              href={`https://wa.me/${waDigits}?text=${encodeURIComponent('Hello Roots to Soul Organic, I would like guidance on choosing the right herbal ritual.')}`}
              target="_blank"
              rel="noreferrer"
              className={cn('header-action-pill', 'header-action-pill--whatsapp')}
              aria-label="Chat with Roots to Soul Organic on WhatsApp"
            >
              <WhatsAppIcon className="header-action-pill__icon" />
              <span className="header-action-pill__label">WhatsApp</span>
            </a>

            {/* Direct Phone Call Pill */}
            <a
              href={`tel:+${phoneDigits}`}
              className={cn('header-action-pill', 'header-action-pill--call')}
              aria-label={`Call Roots to Soul Organic directly at ${formattedPhone}`}
            >
              <Phone className="header-action-pill__icon" aria-hidden="true" />
              <span className={cn('header-action-pill__label', 'header-action-pill__label--full')}>{formattedPhone}</span>
              <span className={cn('header-action-pill__label', 'header-action-pill__label--short')}>Call</span>
            </a>

            <button
              className="bag-trigger"
              type="button"
              onClick={onOpenBag}
              aria-label={`Open shopping bag with ${cartCount} items`}
            >
              <ShoppingBag aria-hidden="true" />
              {cartCount > 0 && <span className="bag-trigger__count animate-bounce-subtle">{cartCount}</span>}
            </button>
            <button
              className="mobile-menu-trigger"
              type="button"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>
    </>
  )
}

export function HeroSection({ onWholesale }: { onWholesale?: () => void } = {}) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-media" aria-hidden="true">
        <video className="hero-video hero-video--desktop" autoPlay loop muted playsInline poster={heroPoster}>
          <source src={desktopHeroVideo} type="video/mp4" />
        </video>
        <video className="hero-video hero-video--mobile" autoPlay loop muted playsInline poster={heroPoster}>
          <source src={mobileHeroVideo} type="video/mp4" />
        </video>
      </div>
      <div className="hero-overlay hero-overlay--desktop" aria-hidden="true" />
      <div className="hero-overlay hero-overlay--mobile" aria-hidden="true" />
      <div className="hero-content page-shell">
        <div className="hero-badge-wrap">
          <p className="eyebrow hero-eyebrow">
            <span className="eyebrow__line" />
            <Sparkles className="eyebrow__icon" aria-hidden="true" />
            NATURE IN EVERY DROP • SUNNAH-INSPIRED
          </p>
        </div>
        <BotanicalHeading as="h1" id="hero-title" className="hero-heading">
          Sunnah-inspired herbal care, <em>crafted from roots to <BotanicalSoul />.</em>
        </BotanicalHeading>
        <p className="hero-copy">
          Pure organic Sidr hair elixirs, cold-infused scalp oils, and antioxidant lip &amp; lash rituals. Mindfully formulated in small artisanal batches for 10,000+ happy customers worldwide.
        </p>
        <div className="hero-actions">
          <a className="button button--dark button--rounded button--glow" href="#shop">
            Shop All Products <ArrowRight aria-hidden="true" />
          </a>
        </div>
      </div>
      <a href="#trust" className="hero-scroll" aria-label="Scroll to discover">
        <ArrowDownRight aria-hidden="true" />
      </a>
    </section>
  )
}

export function TrustStrip() {
  const items = [
    {
      value: '10,000+',
      title: 'Happy Customers',
      sub: 'Across states & countries',
      icon: Star,
    },
    {
      value: '100% Pure',
      title: 'Herbal Actives',
      sub: 'Cold-pressed botanicals',
      icon: Leaf,
    },
    {
      value: 'Sunnah-Led',
      title: 'Sidr & Wild Herbs',
      sub: 'Time-tested holistic care',
      icon: Sprout,
    },
    {
      value: '0% Harsh',
      title: 'Toxin & Paraben Free',
      sub: 'Gentle, safe & cruelty-free',
      icon: ShieldCheck,
    },
  ]
  return (
    <section className="trust-strip" id="trust" aria-label="Our core commitments">
      <div className="trust-strip__inner page-shell">
        {items.map((item) => {
          const Icon = item.icon
          return (
            <div className="trust-item" key={item.title}>
              <div className="trust-item__icon-wrap">
                <Icon aria-hidden="true" />
              </div>
              <div className="trust-item__text">
                <span className="trust-item__value">{item.value}</span>
                <span className="trust-item__label">{item.title}</span>
                <small className="trust-item__sub">{item.sub}</small>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export function CollectionGrid({ onSelect }: { onSelect: (collectionId: string) => void }) {
  return (
    <section className="collections-section section-pad" id="collections">
      <div className="page-shell">
        <div className="section-heading section-heading--center">
          <p className="eyebrow"><span className="eyebrow__line" />Find Your Ritual</p>
          <BotanicalHeading as="h2">Care, <em>Rooted in <BotanicalNature />.</em></BotanicalHeading>
          <p>Thoughtfully made botanical rituals for hair, skin, lips, and eyes, handcrafted to elevate your everyday self-care.</p>
        </div>
        <div className="collection-grid">
          {collections.map((collection, index) => (
            <button
              className={cn('collection-card', `collection-card--${index + 1}`)}
              style={{ backgroundImage: `linear-gradient(180deg, rgba(24, 22, 16, .08) 10%, rgba(24, 22, 16, .78) 100%), url("${collection.image}")` }}
              key={collection.id}
              type="button"
              onClick={() => onSelect(collection.id)}
              aria-label={`Explore ${collection.name}`}
            >
              <span className="collection-card__copy">
                <span className="collection-card__name">{collection.name}</span>
                <span className="collection-card__short">{collection.short}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ProductCard({
  product,
  selectedVariant,
  onSelectVariant,
  onQuickView,
  onAdd,
}: {
  product: StoreProduct
  selectedVariant: number
  onSelectVariant: (index: number) => void
  onQuickView: () => void
  onAdd: () => void
}) {
  const collectionName = collections.find((collection) => product.collectionIds.includes(collection.id))?.name ?? 'Botanical Care'
  const variant = product.variants[selectedVariant] ?? product.variants[0]

  return (
    <article className={cn('product-card', !product.inStock && 'product-card--unavailable')}>
      <div
        className="product-card__image-wrap product-card__image-wrap--clickable"
        role="button"
        tabIndex={0}
        onClick={onQuickView}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onQuickView()
          }
        }}
        aria-label={`Open details for ${product.name}`}
      >
        <img className="product-card__image" src={product.image} alt={product.name} loading="lazy" />
        {product.badge && <span className="product-card__badge">{product.badge}</span>}
        <span className="product-card__tag">{collectionName}</span>
        {!product.inStock && <span className="product-card__sold-out">Sold Out</span>}
      </div>
      <div className="product-card__content">
        <div className="product-card__rating">
          <div className="stars" aria-label={`Rating ${product.rating ?? 5.0} out of 5 stars`}>
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="star-icon" aria-hidden="true" />
            ))}
          </div>
          <span className="rating-score">{product.rating ?? 5.0}</span>
          <span className="rating-count">({product.reviewsCount ?? 48})</span>
        </div>
        <div
          className="product-card__title-row"
          role="button"
          tabIndex={0}
          onClick={onQuickView}
          style={{ cursor: 'pointer' }}
          aria-label={`View details for ${product.name}`}
        >
          <h3>{product.name}</h3>
          <span className="product-card__price">{formatINR(variant.price)}</span>
        </div>
        <p className="product-card__ingredients">{product.ingredients.slice(0, 3).join(' · ')}</p>
        {product.benefits && product.benefits.length > 0 && (
          <div className="product-card__benefits">
            {product.benefits.slice(0, 2).map((benefit) => (
              <span key={benefit} className="benefit-tag">
                <Check className="benefit-icon" aria-hidden="true" /> {benefit}
              </span>
            ))}
          </div>
        )}
        <div className="variant-list" aria-label={`Sizes for ${product.name}`}>
          {product.variants.map((item, index) => (
            <button
              className={cn('variant-pill', selectedVariant === index && 'is-selected')}
              type="button"
              key={`${item.label}-${index}`}
              aria-pressed={selectedVariant === index}
              onClick={() => onSelectVariant(index)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <button
          className="button button--dark button--rounded product-card__add"
          type="button"
          disabled={!product.inStock}
          onClick={onAdd}
        >
          {product.inStock ? (
            <>
              Add to Bag <Plus aria-hidden="true" />
            </>
          ) : (
            'Currently Unavailable'
          )}
        </button>
      </div>
    </article>
  )
}

export function StorySection() {
  return (
    <section className="story-section section-pad" id="story">
      <div className="page-shell">
        <div className="section-heading section-heading--center story-main-head">
          <p className="eyebrow"><span className="eyebrow__line" /><Leaf className="eyebrow__icon" aria-hidden="true" />Our Story &amp; Philosophy</p>
          <BotanicalHeading as="h2">
            Roots to <BotanicalSoul /> <BotanicalOrganic /> – <em><BotanicalNature /> in Every Drop.</em>
          </BotanicalHeading>
          <p className="story-lead-quote">
            &ldquo;Every meaningful journey begins with a need, and ours began with a personal experience.&rdquo;
          </p>
        </div>

        <div className="story-layout">
          {/* Left Column: Round Logo Emblem, Founders Line Art & Heritage Pillars */}
          <div className="story-visual-column">
            <div className="story-emblem-wrap">
              <img
                src="/roots-to-soul-logo.png"
                alt="Roots to Soul Organic Logo Emblem"
                className="story-emblem"
              />
            </div>
            <div className="story-origin-tag">
              <Sparkles className="w-3.5 h-3.5 text-amber-600 inline mr-1" aria-hidden="true" />
              <span>Sunnah-Inspired · Direct From Makers</span>
            </div>

            {/* Founders Journey Art Card - Muslim couple line art illustration */}
            <div className="story-founders-card">
              <div className="story-founders-art-wrap">
                <img
                  src="/founders-line-art.png?v=2"
                  alt="Minimalist continuous line art illustration of the husband & wife founders of Roots to Soul Organic"
                  className="story-founders-img"
                />
              </div>
              <div className="story-founders-caption">
                <span className="story-founders-badge">The Founders</span>
                <h4 className="story-founders-title">A Journey of Two</h4>
                <p className="story-founders-desc">
                  &ldquo;With the support and involvement of my husband, what began as a personal homemade solution grew into Roots to Soul Organic.&rdquo;
                </p>
                <div className="story-founders-meta">
                  <span>Sunnah Inspired</span>
                  <span>•</span>
                  <span>Crafted with Love</span>
                </div>
              </div>
            </div>

            {/* Heritage Highlights balancing vertical height */}
            <div className="story-pillars-list">
              <div className="story-pillar-item">
                <div className="story-pillar-item__icon">
                  <Leaf aria-hidden="true" />
                </div>
                <div>
                  <strong>Pure Sidr &amp; Herbs</strong>
                  <p>Hand-selected botanicals formulated with time-tested Sunnah wisdom.</p>
                </div>
              </div>

              <div className="story-pillar-item">
                <div className="story-pillar-item__icon">
                  <ShieldCheck aria-hidden="true" />
                </div>
                <div>
                  <strong>Small-Batch Freshness</strong>
                  <p>Prepared thoughtfully in homemade batches for guaranteed purity.</p>
                </div>
              </div>

              <div className="story-pillar-item">
                <div className="story-pillar-item__icon">
                  <Sprout aria-hidden="true" />
                </div>
                <div>
                  <strong>10,000+ Happy Customers</strong>
                  <p>Trusted across multiple states and countries by recurring patrons.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Narrative Chapters */}
          <div className="story-copy">
            {/* Chapter 1 */}
            <article className="story-chapter">
              <div className="story-chapter__header">
                <span className="story-chapter__tag">01 · The Beginning</span>
                <h3>From a Personal Need to a Natural Solution</h3>
              </div>
              <p>
                During our years of studies, we both noticed a common problem: excessive hair fall. Instead of depending on countless commercial products, we decided to create something for ourselves — a herbal hair oil and shampoo using ingredients we trusted.
              </p>
              <p>
                What started as a personal effort gradually became something bigger. When we began sharing our products with others, people started noticing the results, placing orders and recommending them to their family and friends.
              </p>
              <p className="story-chapter__highlight">
                Their trust and encouragement inspired us to take this small initiative forward. With the support and involvement of my husband, what began as a homemade solution slowly grew into <strong>Roots to Soul Organic</strong>.
              </p>
            </article>

            {/* Chapter 2 */}
            <article className="story-chapter">
              <div className="story-chapter__header">
                <span className="story-chapter__tag">02 · Our Philosophy</span>
                <h3>Inspired by Nature, Simplicity &amp; Mindful Choices</h3>
              </div>
              <p>
                We believe that personal care should be inspired by nature, simplicity and mindful choices.
              </p>
              <p>
                That&apos;s why we chose a Sunnah-inspired, herbal-based approach, incorporating traditional ingredients such as Sidr and other beneficial herbs into our product range.
              </p>
              <p>
                Our aim is to bring together traditional herbal wisdom and thoughtful product preparation, while focusing on quality, freshness and customer satisfaction.
              </p>
            </article>

            {/* Chapter 3 */}
            <article className="story-chapter">
              <div className="story-chapter__header">
                <span className="story-chapter__tag">03 · More Than Just Products</span>
                <h3>A Journey Built on Trust &amp; Learning</h3>
              </div>
              <p>
                For us, Roots to Soul Organic is not merely a business. It is a journey built on personal experience, continuous learning and the trust of people who chose to become part of it.
              </p>
              <p>
                Today, we are grateful to have served <strong>10,000+ customers</strong> across different states and countries, with many customers returning to us again and again. Every order, every review and every recommendation motivates us to keep improving.
              </p>
              <div className="story-thankyou-card">
                <p>&ldquo;Thank you for trusting us and becoming a part of our journey.&rdquo;</p>
              </div>
            </article>

            {/* Founder Sign-off */}
            <div className="founder-note">
              <span className="founder-note__rule" />
              <div>
                <span className="founder-note__salutation">With gratitude,</span>
                <strong className="founder-note__name">The Founders</strong>
                <span className="founder-note__brand">Roots to Soul Organic</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function TestimonialsSection() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'hair' | 'lip' | 'lash'>('all')

  const filteredTestimonials = useMemo(() => {
    if (activeCategory === 'all') return testimonials
    return testimonials.filter((t) => t.category === activeCategory)
  }, [activeCategory])

  const categories: { id: 'all' | 'hair' | 'lip' | 'lash'; label: string }[] = [
    { id: 'all', label: 'All Reviews (6)' },
    { id: 'hair', label: 'Hair & Scalp Rituals' },
    { id: 'lip', label: 'Organic Lip Care' },
    { id: 'lash', label: 'Lash & Brow Care' },
  ]

  return (
    <section className="testimonials-section section-pad" id="reviews" aria-labelledby="testimonials-heading">
      <div className="page-shell">
        <div className="section-heading section-heading--center">
          <p className="eyebrow">
            <span className="eyebrow__line" />
            <Sparkles className="eyebrow__icon" aria-hidden="true" />
            10,000+ HAPPY PATRONS &bull; REAL STORIES
          </p>
          <BotanicalHeading as="h2" id="testimonials-heading">
            Real Results, <em>Rooted in Care.</em>
          </BotanicalHeading>
          <p>
            Heartfelt experiences of hair fall reduction, scalp renewal, and natural botanical glow from our community across India and overseas.
          </p>
        </div>

        {/* Social Proof Stats Bar */}
        <div className="testimonials-stats-bar">
          <div className="testimonial-stat-item">
            <div className="testimonial-stat-val">
              <span>4.9</span>
              <div className="testimonial-stat-stars" aria-label="4.9 out of 5 stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="star-icon" aria-hidden="true" />
                ))}
              </div>
            </div>
            <span className="testimonial-stat-lbl">1,800+ Five-Star Reviews</span>
          </div>

          <div className="testimonial-stat-divider" aria-hidden="true" />

          <div className="testimonial-stat-item">
            <span className="testimonial-stat-val">10,000+</span>
            <span className="testimonial-stat-lbl">Orders Delivered Worldwide</span>
          </div>

          <div className="testimonial-stat-divider" aria-hidden="true" />

          <div className="testimonial-stat-item">
            <span className="testimonial-stat-val">84%</span>
            <span className="testimonial-stat-lbl">Repeat Patron Reorder Rate</span>
          </div>

          <div className="testimonial-stat-divider" aria-hidden="true" />

          <div className="testimonial-stat-item">
            <span className="testimonial-stat-val">100%</span>
            <span className="testimonial-stat-lbl">Sunnah &amp; Herbal Purity</span>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="testimonials-filters" role="tablist" aria-label="Filter reviews by category">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.id}
              className={cn('testimonial-filter-pill', activeCategory === cat.id && 'is-active')}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Testimonials Cards Grid */}
        <div className="testimonials-grid">
          {filteredTestimonials.map((item) => (
            <article key={item.id} className="testimonial-card">
              <div className="testimonial-card__head">
                <div className="testimonial-card__stars" aria-label={`${item.rating} out of 5 stars`}>
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="star-icon" aria-hidden="true" />
                  ))}
                </div>
                {item.verifiedBuyer && (
                  <span className="testimonial-card__badge">
                    <Check className="w-3 h-3 text-emerald-700" aria-hidden="true" />
                    Verified Patron
                  </span>
                )}
              </div>

              <blockquote className="testimonial-card__quote">
                &ldquo;{item.quote}&rdquo;
              </blockquote>

              <p className="testimonial-card__body">{item.review}</p>

              <div className="testimonial-card__product">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" aria-hidden="true" />
                <span>Ritual: <strong>{item.purchasedProduct}</strong></span>
              </div>

              <div className="testimonial-card__author">
                <div className="testimonial-card__avatar" aria-hidden="true">
                  {item.avatarInitial}
                </div>
                <div className="testimonial-card__meta">
                  <strong className="testimonial-card__name">{item.name}</strong>
                  <span className="testimonial-card__loc">{item.location}</span>
                  <small className="testimonial-card__time">{item.timeframe}</small>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Reassurance Banner */}
        <div className="testimonials-bottom-callout">
          <div>
            <h3>Join our community of healthy hair &amp; mindful skincare.</h3>
            <p>Every bottle prepared fresh in small batches with zero sulfates, parabens, or artificial fragrance.</p>
          </div>
          <a href="#shop" className="button button--dark button--rounded">
            Explore All Formulations <ArrowRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}

export function WholesaleBanner({ onRequest }: { onRequest: () => void }) {
  return (
    <section className="wholesale-section page-shell" id="wholesale">
      <div className="wholesale-banner">
        <div className="wholesale-banner__ornament" aria-hidden="true"><Sprout /></div>
        <div className="wholesale-banner__copy">
          <p className="eyebrow eyebrow--light"><span className="eyebrow__line" />Wholesale &amp; Salon Partnerships</p>
          <BotanicalHeading as="h2" inverted>Good things gr<BotanicalSproutChar char="o" inverted />w <em>together.</em></BotanicalHeading>
          <p>
            Partner with us to offer genuine Sunnah-inspired herbal care to your clients. We welcome salons, wellness boutiques, ayurvedic pharmacies, and organic resellers for custom bulk packaging and wholesale pricing.
          </p>
          <div className="wholesale-perks">
            <span><Check aria-hidden="true" /> Direct Maker Margins</span>
            <span><Check aria-hidden="true" /> Fresh Small Batches</span>
            <span><Check aria-hidden="true" /> Pan-India &amp; Global Dispatch</span>
          </div>
        </div>
        <button className="button button--light button--rounded" type="button" onClick={onRequest}>
          Request Wholesale Price List <ArrowRight aria-hidden="true" />
        </button>
      </div>
    </section>
  )
}

export function SiteFooter({ settings }: { settings: StoreSettings }) {
  return (
    <footer className="site-footer" id="contact">
      <div className="page-shell">
        {/* Top 3-Column Architecture matching the Reference Design */}
        <div className="site-footer__main">
          {/* Column 1: Brand & Narrative */}
          <div className="footer-col footer-col--brand">
            <h2 className="footer-brand-title">
              <RsOrganicWordmark inverted />
            </h2>
            <p className="footer-brand-desc">
              Nature in every drop. Sunnah-inspired herbal care, formulated with pure Sidr leaves and trusted botanicals in fresh small batches.
            </p>
            <nav className="footer-quick-nav" aria-label="Footer navigation">
              <a href="#top">Storefront Home</a>
              <a href="#collections">Collections</a>
              <a href="#shop">Shop All</a>
              <a href="#story">Our Story</a>
              <a href="#reviews">Patron Reviews</a>
            </nav>
          </div>

          {/* Column 2: VISIT / PHYSICAL WORKSHOP APOTHECARY */}
          <div className="footer-col footer-col--visit">
            <span className="footer-section-tag">VISIT</span>
            <div className="footer-visit-info">
              <p className="footer-visit-address">
                <MapPin className="w-3.5 h-3.5 text-amber-500 inline mr-1.5 align-text-bottom" aria-hidden="true" />
                Hyderabad, Telangana, India 500008
              </p>
              <div className="footer-visit-hours">
                <span className="footer-hours-label">
                  <Clock className="w-3.5 h-3.5 text-amber-500 inline mr-1.5" aria-hidden="true" />
                  Workshop Hours:
                </span>
                <p className="footer-hours-open-now">
                  <span className="footer-live-badge">
                    <span className="footer-live-dot" aria-hidden="true" />
                    Open now &bull; Open 24 hours
                  </span>
                </p>
                <p className="footer-hours-detail">
                  Monday – Sunday (24 Hours Daily)
                </p>
              </div>
            </div>
          </div>

          {/* Column 3: CONTACT & CONCIERGE */}
          <div className="footer-col footer-col--contact">
            <span className="footer-section-tag">CONTACT</span>
            <div className="footer-contact-links">
              <a href={`tel:+${whatsappDigits(settings.primaryWhatsapp)}`} className="footer-contact-link">
                <Phone className="footer-link-icon" aria-hidden="true" />
                <span>{formatIndianPhone(settings.primaryWhatsapp)}</span>
              </a>
              <a href={`tel:+${whatsappDigits(settings.secondaryPhone)}`} className="footer-contact-link">
                <Phone className="footer-link-icon" aria-hidden="true" />
                <span>{formatIndianPhone(settings.secondaryPhone)}</span>
              </a>
              <a
                href={`https://wa.me/${whatsappDigits(settings.primaryWhatsapp)}?text=${encodeURIComponent('Hello RS Organics, I would like guidance on choosing the right herbal ritual.')}`}
                target="_blank"
                rel="noreferrer"
                className="footer-contact-link footer-contact-link--whatsapp"
              >
                <WhatsAppIcon className="footer-link-icon footer-link-icon--whatsapp" />
                <span>WhatsApp Direct Concierge</span>
              </a>
              <a
                href="https://www.instagram.com/roots_to_soul/"
                target="_blank"
                rel="noreferrer"
                className="footer-contact-link footer-contact-link--instagram"
              >
                <InstagramIcon className="footer-link-icon footer-link-icon--instagram" />
                <span>Instagram @roots_to_soul</span>
              </a>
              <a href="mailto:rootstosoulorganic@gmail.com" className="footer-contact-link footer-contact-link--email">
                <Mail className="footer-link-icon" aria-hidden="true" />
                <span>rootstosoulorganic@gmail.com</span>
              </a>
              <a
                href="https://maps.google.com/?q=Hyderabad+Telangana+India+500008"
                target="_blank"
                rel="noreferrer"
                className="footer-map-link"
              >
                <MapPin className="footer-link-icon" aria-hidden="true" />
                <span>Google Maps Location</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* The Center Storefront Facade Feature Frame (matching reference design) */}
        <div className="footer-storefront-card">
          <StorefrontIllustration />
        </div>

        {/* Bottom Bar */}
        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} RS Organics (Roots to Soul). Handcrafted in Hyderabad, Telangana, India 500008.</span>
          <div className="footer-bottom-links">
            <a href="/admin/dashboard" className="footer-admin-link">Workshop Studio &bull; Admin Dashboard</a>
          </div>
          <span>Digital Herbal Care Experience</span>
        </div>
      </div>
    </footer>
  )
}

export function QuickViewDialog({
  open,
  product,
  selectedVariant,
  onSelectVariant,
  onAdd,
  onClose,
}: {
  open: boolean
  product: StoreProduct | null
  selectedVariant: number
  onSelectVariant: (index: number) => void
  onAdd: () => void
  onClose: () => void
}) {
  const variant = product?.variants[selectedVariant] ?? product?.variants[0]
  return (
    <DialogShell open={open} onClose={onClose} label={product ? `Quick view: ${product.name}` : 'Product quick view'} className="dialog-shell--product">
      {product && variant && (
        <div className="quick-view-layout">
          <div className="quick-view-layout__image">
            <img src={product.image} alt={product.name} />
            {product.badge && <span className="product-card__badge">{product.badge}</span>}
          </div>
          <div className="quick-view-layout__details">
            <button className="dialog-close" type="button" onClick={onClose} aria-label="Close quick view"><X aria-hidden="true" /></button>
            <p className="eyebrow"><span className="eyebrow__line" />{collections.find((collection) => product.collectionIds.includes(collection.id))?.name ?? 'Botanical Care'}</p>
            <h2>{product.name}</h2>
            <div className="product-card__rating quick-view-rating">
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="star-icon" aria-hidden="true" />
                ))}
              </div>
              <span className="rating-score">{product.rating ?? 5.0}</span>
              <span className="rating-count">({product.reviewsCount ?? 48} verified reviews)</span>
            </div>
            <p className="quick-view-price">{formatINR(variant.price)}</p>
            <p className="quick-view-description">{product.description}</p>
            {product.benefits && product.benefits.length > 0 && (
              <div className="quick-view-benefits">
                {product.benefits.map((b) => (
                  <span key={b} className="benefit-tag"><Check className="benefit-icon" aria-hidden="true" /> {b}</span>
                ))}
              </div>
            )}
            <div className="quick-view-ingredients"><span>Key Ingredients</span><p>{product.ingredients.join(' · ')}</p></div>
            <div className="quick-view-usage"><span>How to Use</span><p>{product.howToUse}</p></div>
            <div className="quick-view-size">
              <span>Choose Your Size</span>
              <div className="variant-list">
                {product.variants.map((item, index) => (
                  <button
                    key={item.label}
                    type="button"
                    className={cn('variant-pill', selectedVariant === index && 'is-selected')}
                    aria-pressed={selectedVariant === index}
                    onClick={() => onSelectVariant(index)}
                  >
                    {item.label} · {formatINR(item.price)}
                  </button>
                ))}
              </div>
            </div>
            <button className="button button--dark button--rounded quick-view-add" type="button" disabled={!product.inStock} onClick={onAdd}>
              {product.inStock ? <>Add to Bag <ArrowRight aria-hidden="true" /></> : 'Currently Unavailable'}
            </button>
            <p className="quick-view-footnote"><Check aria-hidden="true" /> Handcrafted in small fresh batches • 100% Herbal Purity Guarantee</p>
          </div>
        </div>
      )}
    </DialogShell>
  )
}

export function WholesaleDialog({
  open,
  onClose,
  onSubmit,
}: {
  open: boolean
  onClose: () => void
  onSubmit: (lead: Omit<WholesaleLead, 'id' | 'createdAt'>) => void
}) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    onSubmit({
      businessName: String(formData.get('businessName') ?? '').trim(),
      city: String(formData.get('city') ?? '').trim(),
      phone: String(formData.get('phone') ?? '').trim(),
      estimatedQuantity: String(formData.get('quantity') ?? '').trim(),
    })
    event.currentTarget.reset()
  }

  return (
    <DialogShell open={open} onClose={onClose} label="Wholesale enquiry form" className="dialog-shell--form">
      <div className="form-dialog-head">
        <button className="dialog-close" type="button" onClick={onClose} aria-label="Close enquiry form"><X aria-hidden="true" /></button>
        <p className="eyebrow"><span className="eyebrow__line" />Grow With Us</p>
        <h2>Let&apos;s build a lasting <em>herbal partnership.</em></h2>
        <p>Share a few details and our direct production team will connect with wholesale catalogues and exclusive trade terms.</p>
      </div>
      <form className="form-stack" onSubmit={handleSubmit}>
        <label className="form-field"><span>Business / Salon Name</span><input name="businessName" autoComplete="organization" required placeholder="e.g. Blossom Organic Spa" /></label>
        <div className="form-field-row">
          <label className="form-field"><span>City</span><input name="city" autoComplete="address-level2" required placeholder="e.g. Hyderabad" /></label>
          <label className="form-field"><span>Phone / WhatsApp</span><input name="phone" type="tel" autoComplete="tel" required placeholder="+91 98765 43210" /></label>
        </div>
        <label className="form-field"><span>Estimated Monthly Quantity</span><input name="quantity" required placeholder="e.g. 50–100 units / month" /></label>
        <button className="button button--dark button--rounded form-submit" type="submit">Submit Wholesale Enquiry <ArrowRight aria-hidden="true" /></button>
        <p className="form-privacy">Your enquiry will appear directly in the admin dashboard for this session.</p>
      </form>
    </DialogShell>
  )
}

export function BagDialog({
  open,
  onClose,
  cart,
  products,
  settings,
  onQuantityChange,
  onRemove,
}: {
  open: boolean
  onClose: () => void
  cart: CartLine[]
  products: StoreProduct[]
  settings: StoreSettings
  onQuantityChange: (productId: string, variantIndex: number, quantity: number) => void
  onRemove: (productId: string, variantIndex: number) => void
}) {
  const [customerName, setCustomerName] = useState('')
  const [deliveryAddress, setDeliveryAddress] = useState('')
  const items = cart.flatMap((line) => {
    const product = products.find((item) => item.id === line.productId)
    const variant = product?.variants[line.variantIndex]
    return product && variant ? [{ line, product, variant }] : []
  })
  const subtotal = items.reduce((total, item) => total + item.variant.price * item.line.quantity, 0)
  const freeShippingThreshold = 999
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal)

  function handleCheckout(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!items.length) return
    const summary = items.map(({ line, product, variant }) => `• ${product.name} (${variant.label}) × ${line.quantity} — ${formatINR(variant.price * line.quantity)}`).join('\n')
    const message = [
      '🌿 *New Order Request — Roots to Soul Organic*',
      '--------------------------------',
      summary,
      '--------------------------------',
      `*Total Order Value:* ${formatINR(subtotal)}`,
      `*Customer Name:* ${customerName.trim()}`,
      `*Delivery Address / City:* ${deliveryAddress.trim()}`,
      '',
      'Please confirm payment options (UPI/GPay/Bank) & shipping time. Thank you!',
    ].join('\n')
    window.open(`https://wa.me/${whatsappDigits(settings.primaryWhatsapp)}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <DialogShell open={open} onClose={onClose} label="Shopping bag" className="dialog-shell--sheet">
      <div className="bag-head">
        <div>
          <p className="eyebrow"><span className="eyebrow__line" />Your Daily Ritual</p>
          <h2>Your Bag <span>({items.reduce((total, item) => total + item.line.quantity, 0)} items)</span></h2>
        </div>
        <button className="dialog-close" type="button" onClick={onClose} aria-label="Close shopping bag"><X aria-hidden="true" /></button>
      </div>

      {subtotal > 0 && (
        <div className="shipping-progress">
          {remainingForFreeShipping > 0 ? (
            <p>Add <strong>{formatINR(remainingForFreeShipping)}</strong> more to unlock <strong>Free Express Shipping!</strong> 🚚</p>
          ) : (
            <p className="free-shipping-unlocked">🎉 <strong>Congratulations!</strong> You qualify for <strong>FREE Shipping!</strong></p>
          )}
          <div className="shipping-progress__bar">
            <div className="shipping-progress__fill" style={{ width: `${Math.min(100, (subtotal / freeShippingThreshold) * 100)}%` }} />
          </div>
        </div>
      )}

      {items.length ? (
        <>
          <div className="bag-items">
            {items.map(({ line, product, variant }) => (
              <article className="bag-item" key={`${line.productId}-${line.variantIndex}`}>
                <img src={product.image} alt={product.name} />
                <div className="bag-item__body">
                  <div className="bag-item__title">
                    <div>
                      <h3>{product.name}</h3>
                      <span className="bag-item__variant">{variant.label}</span>
                    </div>
                    <strong>{formatINR(variant.price * line.quantity)}</strong>
                  </div>
                  <div className="bag-item__controls">
                    <div className="quantity-control" aria-label={`Quantity for ${product.name}`}>
                      <button type="button" onClick={() => onQuantityChange(product.id, line.variantIndex, line.quantity - 1)} aria-label={`Decrease ${product.name} quantity`}><Minus aria-hidden="true" /></button>
                      <span>{line.quantity}</span>
                      <button type="button" onClick={() => onQuantityChange(product.id, line.variantIndex, line.quantity + 1)} aria-label={`Increase ${product.name} quantity`}><Plus aria-hidden="true" /></button>
                    </div>
                    <button className="text-action" type="button" onClick={() => onRemove(product.id, line.variantIndex)}>Remove</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <form className="bag-checkout" onSubmit={handleCheckout}>
            <label className="form-field"><span>Full Name</span><input value={customerName} onChange={(event) => setCustomerName(event.target.value)} required autoComplete="name" placeholder="Your name" /></label>
            <label className="form-field"><span>Complete Delivery Address</span><textarea value={deliveryAddress} onChange={(event) => setDeliveryAddress(event.target.value)} required autoComplete="street-address" placeholder="House/Flat No., Street, Landmark, City & Pincode" rows={3} /></label>
            <div className="bag-subtotal">
              <div>
                <span>Subtotal</span>
                <small className="subtotal-tax-note">Fresh small batch • Handcrafted with love</small>
              </div>
              <strong>{formatINR(subtotal)}</strong>
            </div>
            <button className="button button--dark button--rounded form-submit button--glow" type="submit">
              Order via WhatsApp <ArrowRight aria-hidden="true" />
            </button>
            <p className="form-privacy">Instant confirmation and tracking will be shared on WhatsApp.</p>
          </form>
        </>
      ) : (
        <div className="bag-empty">
          <span className="bag-empty__icon"><ShoppingBag aria-hidden="true" /></span>
          <h3>Your bag is waiting for a ritual.</h3>
          <p>Explore our small-batch herbal care essentials and add your favourites to begin.</p>
          <button className="button button--dark button--rounded" type="button" onClick={onClose}>
            Explore Products <ArrowRight aria-hidden="true" />
          </button>
        </div>
      )}
    </DialogShell>
  )
}
