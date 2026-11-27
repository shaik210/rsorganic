'use client'

import { useEffect, useMemo, useState } from 'react'
import { cn } from '@/lib/utils'
import { BotanicalHeading } from '@/components/botanical-heading'
import {
  ArrowRight,
  Check,
  RotateCcw,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  X,
} from 'lucide-react'
import {
  BagDialog,
  CollectionGrid,
  HeroSection,
  ProductCard,
  QuickViewDialog,
  SiteFooter,
  SiteHeader,
  StorySection,
  TestimonialsSection,
  TrustStrip,
} from '@/components/storefront-sections'
import {
  collections,
  initialProducts,
  initialSettings,
  type CartLine,
  type StoreProduct,
  type StoreSettings,
  type WholesaleLead,
} from '@/lib/store-data'

export function RsOrganicStore() {
  const [products, setProducts] = useState<StoreProduct[]>(initialProducts)
  const [settings, setSettings] = useState<StoreSettings>(initialSettings)
  const [leads, setLeads] = useState<WholesaleLead[]>([])
  const [cart, setCart] = useState<CartLine[]>([])

  // Filter & Search states
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCollection, setActiveCollection] = useState('all')
  const [sortBy, setSortBy] = useState('featured')
  const [inStockOnly, setInStockOnly] = useState(false)

  const [variantSelections, setVariantSelections] = useState<Record<string, number>>({})
  const [quickProduct, setQuickProduct] = useState<StoreProduct | null>(null)
  const [quickVariant, setQuickVariant] = useState(0)
  const [wholesaleOpen, setWholesaleOpen] = useState(false)
  const [bagOpen, setBagOpen] = useState(false)
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  // Sync with localStorage if updated via /admin/dashboard
  useEffect(() => {
    try {
      const savedProducts = localStorage.getItem('rs_products')
      if (savedProducts) setProducts(JSON.parse(savedProducts))
      const savedSettings = localStorage.getItem('rs_settings')
      if (savedSettings) {
        const parsed = JSON.parse(savedSettings)
        if (parsed.primaryWhatsapp === '8639261791') {
          parsed.primaryWhatsapp = '8639261791'
        }
        setSettings(parsed)
      }
    } catch { }
  }, [])

  // Comprehensive global filtering & searching
  const filteredProducts = useMemo(() => {
    let result = [...products]

    // 1. Filter by collection
    if (activeCollection !== 'all') {
      result = result.filter((product) => product.collectionIds.includes(activeCollection))
    }

    // 2. Global live search query across name, description, ingredients, benefits
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim()
      result = result.filter((product) => {
        const inName = product.name.toLowerCase().includes(q)
        const inDesc = product.description.toLowerCase().includes(q)
        const inIngredients = product.ingredients.some((ing) => ing.toLowerCase().includes(q))
        const inBenefits = product.benefits?.some((b) => b.toLowerCase().includes(q)) ?? false
        const inBadge = product.badge?.toLowerCase().includes(q) ?? false
        return inName || inDesc || inIngredients || inBenefits || inBadge
      })
    }

    // 3. Filter by stock status
    if (inStockOnly) {
      result = result.filter((product) => product.inStock)
    }

    // 4. Sort
    if (sortBy === 'price-asc') {
      result.sort((a, b) => (a.variants[0]?.price ?? 0) - (b.variants[0]?.price ?? 0))
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => (b.variants[0]?.price ?? 0) - (a.variants[0]?.price ?? 0))
    } else if (sortBy === 'rating') {
      result.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
    }

    return result
  }, [products, activeCollection, searchQuery, inStockOnly, sortBy])

  const cartCount = cart.reduce((total, line) => total + line.quantity, 0)
  const hasActiveFilters = searchQuery !== '' || activeCollection !== 'all' || inStockOnly || sortBy !== 'featured'

  function resetFilters() {
    setSearchQuery('')
    setActiveCollection('all')
    setInStockOnly(false)
    setSortBy('featured')
  }

  function showToast(text: string) {
    setToastMessage(text)
    window.setTimeout(() => {
      setToastMessage((current) => (current === text ? null : current))
    }, 3200)
  }

  function selectCollection(collectionId: string) {
    setActiveCollection(collectionId)
    window.setTimeout(() => document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 0)
  }

  function addToBag(product: StoreProduct, variantIndex: number) {
    if (!product.inStock) return
    const variant = product.variants[variantIndex] ?? product.variants[0]
    setCart((current) => {
      const existing = current.find((line) => line.productId === product.id && line.variantIndex === variantIndex)
      return existing
        ? current.map((line) => line.productId === product.id && line.variantIndex === variantIndex ? { ...line, quantity: line.quantity + 1 } : line)
        : [...current, { productId: product.id, variantIndex, quantity: 1 }]
    })
    showToast(`Added ${product.name} (${variant.label}) to your bag!`)
  }

  function changeQuantity(productId: string, variantIndex: number, quantity: number) {
    if (quantity < 1) {
      setCart((current) => current.filter((line) => !(line.productId === productId && line.variantIndex === variantIndex)))
      return
    }
    setCart((current) => current.map((line) => line.productId === productId && line.variantIndex === variantIndex ? { ...line, quantity } : line))
  }

  function addWholesaleLead(lead: Omit<WholesaleLead, 'id' | 'createdAt'>) {
    const updated = [{ ...lead, id: crypto.randomUUID(), createdAt: new Date().toISOString() }, ...leads]
    setLeads(updated)
    try {
      localStorage.setItem('rs_leads', JSON.stringify(updated))
    } catch { }
    setWholesaleOpen(false)
    showToast('Wholesale enquiry received! Our team will get back to you.')
  }

  return (
    <div className="storefront-app">
      <SiteHeader
        announcement={settings.announcement}
        cartCount={cartCount}
        phone={settings.primaryWhatsapp}
        whatsapp={settings.primaryWhatsapp}
        onOpenBag={() => setBagOpen(true)}
      />

      {toastMessage && (
        <div className="cart-toast" role="status" aria-live="polite">
          <div className="cart-toast__inner">
            <span className="cart-toast__icon"><Check aria-hidden="true" /></span>
            <span className="cart-toast__text">{toastMessage}</span>
            <button
              className="cart-toast__action"
              type="button"
              onClick={() => {
                setToastMessage(null)
                setBagOpen(true)
              }}
            >
              View Bag <ShoppingBag aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      <main>
        <HeroSection />
        <TrustStrip />
        <CollectionGrid onSelect={selectCollection} />

        {/* Catalog Section with Global Filter beside the cards */}
        <section className="catalog-section section-pad" id="shop">
          <div className="page-shell">
            <div className="section-heading section-heading--center">
              <p className="eyebrow"><span className="eyebrow__line" />All Products &amp; Remedies</p>
              <BotanicalHeading as="h2">Botanical <em>Rituals &amp; Care.</em></BotanicalHeading>
              <p>Small-batch formulas crafted with wild Sidr leaves and trusted organic herbs for hair, skin, and daily wellness.</p>
            </div>

            <div className="catalog-layout">
              {/* Global Filter Sidebar Beside Cards */}
              <aside className="catalog-sidebar" aria-label="Product search and filters">
                <div className="catalog-sidebar__card">
                  <div className="catalog-sidebar__head">
                    <div className="catalog-sidebar__title">
                      <SlidersHorizontal className="w-4 h-4 text-amber-700" aria-hidden="true" />
                      <span>Search &amp; Filter</span>
                    </div>
                    {hasActiveFilters && (
                      <button type="button" className="catalog-sidebar__reset" onClick={resetFilters}>
                        <RotateCcw className="w-3 h-3" />
                        <span>Reset</span>
                      </button>
                    )}
                  </div>

                  {/* Global Live Search Input */}
                  <div className="catalog-search-wrap">
                    <label htmlFor="catalog-search" className="catalog-filter-label">Search Any Item</label>
                    <div className="catalog-search-box">
                      <Search className="catalog-search-icon" aria-hidden="true" />
                      <input
                        id="catalog-search"
                        type="search"
                        placeholder="Search hair oil, shampoo, balm..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="catalog-search-input"
                      />
                      {searchQuery && (
                        <button
                          type="button"
                          className="catalog-search-clear"
                          onClick={() => setSearchQuery('')}
                          aria-label="Clear search"
                        >
                          <X aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Collection Categories */}
                  <div className="catalog-filter-group">
                    <label className="catalog-filter-label">Browse by Collection</label>
                    <div className="catalog-filter-options">
                      <button
                        type="button"
                        className={cn('catalog-filter-option', activeCollection === 'all' && 'is-active')}
                        onClick={() => setActiveCollection('all')}
                      >
                        <span>All Formulations</span>
                        <span className="catalog-filter-option__count">{products.length}</span>
                      </button>
                      {collections.map((col) => {
                        const count = products.filter((p) => p.collectionIds.includes(col.id)).length
                        return (
                          <button
                            type="button"
                            key={col.id}
                            className={cn('catalog-filter-option', activeCollection === col.id && 'is-active')}
                            onClick={() => setActiveCollection(col.id)}
                          >
                            <span>{col.name}</span>
                            <span className="catalog-filter-option__count">{count}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Sort Selection */}
                  <div className="catalog-filter-group">
                    <label htmlFor="catalog-sort" className="catalog-filter-label">Sort By</label>
                    <select
                      id="catalog-sort"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="catalog-sort-select"
                    >
                      <option value="featured">Featured Favorites</option>
                      <option value="price-asc">Price: Low to High</option>
                      <option value="price-desc">Price: High to Low</option>
                      <option value="rating">Top Customer Rated</option>
                    </select>
                  </div>

                  {/* In-Stock Filter */}
                  <div className="catalog-filter-group">
                    <label className="catalog-filter-checkbox">
                      <input
                        type="checkbox"
                        checked={inStockOnly}
                        onChange={(e) => setInStockOnly(e.target.checked)}
                      />
                      <span>In-Stock Only</span>
                    </label>
                  </div>
                </div>
              </aside>

              {/* Product Cards Column */}
              <div className="catalog-main">
                <div className="catalog-main-header">
                  <span className="catalog-results-count">
                    Showing <strong>{filteredProducts.length}</strong> {filteredProducts.length === 1 ? 'product' : 'products'}
                    {searchQuery && <> for &ldquo;{searchQuery}&rdquo;</>}
                  </span>
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="catalog-clear-pill"
                    >
                      Clear &ldquo;{searchQuery}&rdquo; <X className="w-3 h-3" />
                    </button>
                  )}
                </div>

                {filteredProducts.length > 0 ? (
                  <div className="product-grid">
                    {filteredProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        selectedVariant={variantSelections[product.id] ?? 0}
                        onSelectVariant={(index) => setVariantSelections((current) => ({ ...current, [product.id]: index }))}
                        onQuickView={() => { setQuickProduct(product); setQuickVariant(variantSelections[product.id] ?? 0) }}
                        onAdd={() => addToBag(product, variantSelections[product.id] ?? 0)}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="catalog-empty">
                    <Search className="w-10 h-10 text-amber-700/60 mx-auto mb-3" />
                    <h3>No matching botanical rituals found</h3>
                    <p>Try searching with another keyword or reset the filter to view all products.</p>
                    <button className="button button--dark button--rounded" type="button" onClick={resetFilters}>
                      View All Products <ArrowRight aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        <StorySection />
        <TestimonialsSection />
        <SiteFooter settings={settings} />
      </main>

      <QuickViewDialog
        open={Boolean(quickProduct)}
        product={quickProduct}
        selectedVariant={quickVariant}
        onSelectVariant={setQuickVariant}
        onAdd={() => { if (quickProduct) addToBag(quickProduct, quickVariant); setQuickProduct(null) }}
        onClose={() => setQuickProduct(null)}
      />
      <BagDialog
        open={bagOpen}
        onClose={() => setBagOpen(false)}
        cart={cart}
        products={products}
        settings={settings}
        onQuantityChange={changeQuantity}
        onRemove={(productId, variantIndex) => setCart((current) => current.filter((line) => !(line.productId === productId && line.variantIndex === variantIndex)))}
      />
    </div>
  )
}
