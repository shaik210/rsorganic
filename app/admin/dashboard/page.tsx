'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowLeft, Sparkles } from 'lucide-react'
import { AdminPanel } from '@/components/admin-panel'
import { BrandMark } from '@/components/brand-mark'
import { initialProducts, initialSettings, type StoreProduct, type StoreSettings, type WholesaleLead } from '@/lib/store-data'

export default function AdminDashboardPage() {
  const [products, setProducts] = useState<StoreProduct[]>(initialProducts)
  const [settings, setSettings] = useState<StoreSettings>(initialSettings)
  const [leads, setLeads] = useState<WholesaleLead[]>([])
  const [loaded, setLoaded] = useState(false)

  // Load from localStorage if present
  useEffect(() => {
    try {
      const savedProducts = localStorage.getItem('rs_products')
      if (savedProducts) setProducts(JSON.parse(savedProducts))
      const savedSettings = localStorage.getItem('rs_settings')
      if (savedSettings) setSettings(JSON.parse(savedSettings))
      const savedLeads = localStorage.getItem('rs_leads')
      if (savedLeads) setLeads(JSON.parse(savedLeads))
    } catch {
      // fallback to initial
    }
    setLoaded(true)
  }, [])

  function updatePrice(productId: string, variantIndex: number, price: number) {
    setProducts((current) => {
      const updated = current.map((product) => {
        if (product.id !== productId) return product
        const variants = [...product.variants]
        if (variants[variantIndex]) {
          variants[variantIndex] = { ...variants[variantIndex], price }
        }
        return { ...product, variants }
      })
      try {
        localStorage.setItem('rs_products', JSON.stringify(updated))
      } catch {}
      return updated
    })
  }

  function toggleStock(productId: string, inStock: boolean) {
    setProducts((current) => {
      const updated = current.map((product) =>
        product.id === productId ? { ...product, inStock } : product
      )
      try {
        localStorage.setItem('rs_products', JSON.stringify(updated))
      } catch {}
      return updated
    })
  }

  function updateSettings(newSettings: StoreSettings) {
    setSettings(newSettings)
    try {
      localStorage.setItem('rs_settings', JSON.stringify(newSettings))
    } catch {}
  }

  function addProduct(product: Omit<StoreProduct, 'id' | 'inStock'>) {
    setProducts((current) => {
      const newProduct: StoreProduct = {
        ...product,
        id: product.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
        inStock: true,
      }
      const updated = [newProduct, ...current]
      try {
        localStorage.setItem('rs_products', JSON.stringify(updated))
      } catch {}
      return updated
    })
  }

  return (
    <div className="storefront-app admin-portal-screen">
      {/* Admin Dedicated Navigation Header */}
      <header className="site-header" style={{ position: 'relative' }}>
        <div className="site-header__inner">
          <BrandMark />
          <div className="header-actions">
            <Link href="/" className="button button--secondary button--rounded" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 18px', fontSize: '13px' }}>
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Storefront</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Admin Panel Body */}
      {loaded && (
        <AdminPanel
          products={products}
          leads={leads}
          settings={settings}
          onPriceChange={updatePrice}
          onStockChange={toggleStock}
          onSettingsChange={updateSettings}
          onAddProduct={addProduct}
        />
      )}
    </div>
  )
}
