'use client'

import { useState, type FormEvent } from 'react'
import { ArrowRight, Check, Plus, Settings2, ShoppingBasket, Store, X } from 'lucide-react'
import { DialogShell } from '@/components/storefront-sections'
import { collections, heroPoster, type StoreProduct, type StoreSettings, type WholesaleLead } from '@/lib/store-data'
import { cn } from '@/lib/utils'

type AdminTab = 'products' | 'leads' | 'settings'

export function AdminPanel({
  products,
  leads,
  settings,
  onPriceChange,
  onStockChange,
  onSettingsChange,
  onAddProduct,
}: {
  products: StoreProduct[]
  leads: WholesaleLead[]
  settings: StoreSettings
  onPriceChange: (productId: string, variantIndex: number, price: number) => void
  onStockChange: (productId: string, inStock: boolean) => void
  onSettingsChange: (settings: StoreSettings) => void
  onAddProduct: (product: Omit<StoreProduct, 'id' | 'inStock'>) => void
}) {
  const [activeTab, setActiveTab] = useState<AdminTab>('products')
  const [addProductOpen, setAddProductOpen] = useState(false)
  const tabs: { id: AdminTab; label: string; icon: typeof Store }[] = [
    { id: 'products', label: 'Products & Inventory', icon: ShoppingBasket },
    { id: 'leads', label: 'B2B & Wholesale Leads', icon: Store },
    { id: 'settings', label: 'Store Settings', icon: Settings2 },
  ]

  return (
    <main className="admin-page page-shell">
      <div className="admin-intro">
        <div>
          <p className="eyebrow"><span className="eyebrow__line" />Your Workshop Studio</p>
          <h1>Roots to Soul <em>Studio Manager.</em></h1>
          <p>Update real-time prices, live inventory stock, or view B2B salon enquiries.</p>
        </div>
        <div className="admin-status"><span className="admin-status__dot" /> Live Session Preview</div>
      </div>

      <nav className="admin-tabs" aria-label="Admin sections" role="tablist">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button key={id} type="button" role="tab" aria-selected={activeTab === id} className={cn('admin-tab', activeTab === id && 'is-active')} onClick={() => setActiveTab(id)}>
            <Icon aria-hidden="true" />{label}{id === 'leads' && leads.length > 0 && <span className="admin-tab__count">{leads.length}</span>}
          </button>
        ))}
      </nav>

      {activeTab === 'products' && (
        <section className="admin-card" role="tabpanel" aria-label="Products and inventory">
          <div className="admin-card__head">
            <div>
              <h2>Products &amp; Inventory</h2>
              <p>Configure product variants, live INR prices, and in-stock toggles.</p>
            </div>
            <button className="button button--dark button--rounded" type="button" onClick={() => setAddProductOpen(true)}>
              <Plus aria-hidden="true" /> Add New Product
            </button>
          </div>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead><tr><th>Product</th><th>Size &amp; Price (₹)</th><th>Stock Status</th></tr></thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id}>
                    <td>
                      <div className="admin-product">
                        <img src={product.image} alt={product.name} />
                        <div>
                          <strong>{product.name}</strong>
                          <span>{product.ingredients.slice(0, 2).join(' · ')}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="admin-variant-prices">
                        {product.variants.map((variant, index) => (
                          <label key={`${variant.label}-${index}`}>
                            <span>{variant.label}</span>
                            <div>
                              <span>₹</span>
                              <input
                                type="number"
                                min="0"
                                step="1"
                                aria-label={`${product.name} ${variant.label} price in rupees`}
                                value={variant.price}
                                onChange={(event) => onPriceChange(product.id, index, Math.max(0, Number(event.target.value)))}
                              />
                            </div>
                          </label>
                        ))}
                      </div>
                    </td>
                    <td>
                      <button
                        className={cn('stock-toggle', product.inStock && 'is-in-stock')}
                        type="button"
                        role="switch"
                        aria-checked={product.inStock}
                        onClick={() => onStockChange(product.id, !product.inStock)}
                      >
                        <span className="stock-toggle__track"><span /></span>
                        <span>{product.inStock ? 'In Stock' : 'Out of Stock'}</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="admin-footnote"><Check aria-hidden="true" /> Price and stock changes update the customer storefront immediately.</p>
        </section>
      )}

      {activeTab === 'leads' && (
        <section className="admin-card" role="tabpanel" aria-label="B2B and wholesale leads">
          <div className="admin-card__head">
            <div>
              <h2>B2B &amp; Wholesale Inquiries</h2>
              <p>Direct requests from wellness spas, organic stores, and salons.</p>
            </div>
            <span className="lead-count">{leads.length} {leads.length === 1 ? 'enquiry' : 'enquiries'}</span>
          </div>
          {leads.length ? (
            <div className="admin-table-wrap">
              <table className="admin-table lead-table">
                <thead><tr><th>Business / Contact</th><th>Location</th><th>Monthly Quantity</th><th>Received</th><th>Quick Action</th></tr></thead>
                <tbody>
                  {leads.map((lead) => (
                    <tr key={lead.id}>
                      <td><strong>{lead.businessName}</strong><span className="table-subtext">{lead.phone}</span></td>
                      <td>{lead.city}</td>
                      <td>{lead.estimatedQuantity}</td>
                      <td>{new Date(lead.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</td>
                      <td>
                        <a
                          className="reply-link"
                          href={`https://wa.me/91${lead.phone.replace(/\D/g, '')}?text=${encodeURIComponent(`Hello ${lead.businessName}, thank you for reaching out to Roots to Soul Organic regarding wholesale opportunities. We'd love to share our catalog and wholesale pricing.`)}`}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Reply on WhatsApp <ArrowRight aria-hidden="true" />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="admin-empty">
              <span className="admin-empty__icon"><Store aria-hidden="true" /></span>
              <h3>No wholesale inquiries yet.</h3>
              <p>Inquiries submitted through the wholesale contact form on the storefront will appear here instantly.</p>
            </div>
          )}
        </section>
      )}

      {activeTab === 'settings' && (
        <section className="admin-card settings-card" role="tabpanel" aria-label="Store settings">
          <div className="admin-card__head">
            <div>
              <h2>Storefront Global Settings</h2>
              <p>Manage header announcement banner and WhatsApp order routing.</p>
            </div>
            <span className="settings-live"><span /> Live Sync</span>
          </div>
          <div className="settings-form">
            <label className="form-field">
              <span>Announcement Bar Message</span>
              <textarea
                rows={3}
                value={settings.announcement}
                onChange={(event) => onSettingsChange({ ...settings, announcement: event.target.value })}
              />
            </label>
            <div className="form-field-row">
              <label className="form-field">
                <span>Primary WhatsApp Number (Order Routing)</span>
                <input
                  type="tel"
                  value={settings.primaryWhatsapp}
                  onChange={(event) => onSettingsChange({ ...settings, primaryWhatsapp: event.target.value })}
                />
              </label>
              <label className="form-field">
                <span>Secondary Phone Number</span>
                <input
                  type="tel"
                  value={settings.secondaryPhone}
                  onChange={(event) => onSettingsChange({ ...settings, secondaryPhone: event.target.value })}
                />
              </label>
            </div>
            <div className="settings-note">
              <Check aria-hidden="true" />
              <p>Settings seamlessly sync with the customer-facing storefront header, WhatsApp checkout, and customer concierge.</p>
            </div>
          </div>
        </section>
      )}

      <AddProductDialog
        open={addProductOpen}
        onClose={() => setAddProductOpen(false)}
        onAdd={(product) => { onAddProduct(product); setAddProductOpen(false) }}
      />
    </main>
  )
}

function AddProductDialog({
  open,
  onClose,
  onAdd,
}: {
  open: boolean
  onClose: () => void
  onAdd: (product: Omit<StoreProduct, 'id' | 'inStock'>) => void
}) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') ?? '').trim()
    const collectionId = String(formData.get('collection') ?? 'healthy-hair-essentials')
    const size = String(formData.get('size') ?? '').trim() || '100 ml'
    const price = Number(formData.get('price') ?? 0)
    const image = String(formData.get('image') ?? '').trim() || heroPoster
    const ingredients = String(formData.get('ingredients') ?? '').split(',').map((item) => item.trim()).filter(Boolean)
    const howToUse = String(formData.get('howToUse') ?? '').trim() || 'Apply a small amount as part of your regular botanical care routine.'
    const description = String(formData.get('description') ?? '').trim() || 'A thoughtfully made botanical care essential.'
    onAdd({
      name,
      collectionIds: [collectionId],
      description,
      ingredients: ingredients.length ? ingredients : ['Botanical ingredients'],
      howToUse,
      image,
      variants: [{ label: size, price }],
      rating: 5.0,
      reviewsCount: 1,
      badge: 'New Arrival',
      benefits: ['100% Herbal', 'Handcrafted', 'Safe & Pure'],
    })
    event.currentTarget.reset()
  }

  return (
    <DialogShell open={open} onClose={onClose} label="Add a new product" className="dialog-shell--form">
      <div className="form-dialog-head">
        <button className="dialog-close" type="button" onClick={onClose} aria-label="Close add product form"><X aria-hidden="true" /></button>
        <p className="eyebrow"><span className="eyebrow__line" />Expand Your Range</p>
        <h2>Create a new <em>botanical ritual.</em></h2>
        <p>Introduce a new handcrafted creation to your online store.</p>
      </div>
      <form className="form-stack" onSubmit={handleSubmit}>
        <label className="form-field"><span>Product Name</span><input name="name" required placeholder="e.g. Saffron Face Glow Mist" /></label>
        <label className="form-field"><span>Collection</span><select name="collection" defaultValue="healthy-hair-essentials">{collections.map((collection) => <option value={collection.id} key={collection.id}>{collection.name}</option>)}</select></label>
        <div className="form-field-row">
          <label className="form-field"><span>Initial Size</span><input name="size" required placeholder="100 ml" /></label>
          <label className="form-field"><span>Price (₹)</span><input name="price" type="number" min="0" step="1" required placeholder="499" /></label>
        </div>
        <label className="form-field"><span>Key Ingredients (comma separated)</span><input name="ingredients" placeholder="Pure Sidr, Aloe Vera, Rose Petals" /></label>
        <label className="form-field"><span>How to Use</span><textarea name="howToUse" rows={2} placeholder="Directions for best results" /></label>
        <label className="form-field"><span>Image URL</span><input name="image" type="url" placeholder="Paste image URL (optional)" /></label>
        <label className="form-field"><span>Description</span><textarea name="description" rows={3} placeholder="A few words about the benefits of this ritual" /></label>
        <button className="button button--dark button--rounded form-submit" type="submit">
          <Plus aria-hidden="true" /> Publish New Ritual
        </button>
      </form>
    </DialogShell>
  )
}
