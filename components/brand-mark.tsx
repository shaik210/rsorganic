'use client'

import React from 'react'
import { cn } from '@/lib/utils'
import { RootsToSoulWordmark, BotanicalStarO, BotanicalSproutChar } from './brand-wordmark'

export function BrandMark({ compact = false, className }: { compact?: boolean; className?: string }) {
  return (
    <a
      className={cn('brand-mark', compact && 'brand-mark--compact', className)}
      href="#top"
      aria-label="Roots to Soul Organic home"
    >
      <span className="brand-mark__asset" aria-hidden="true">
        <img src="/roots-to-soul-logo.png" alt="Roots to Soul Organic Logo" />
      </span>
      <span className="brand-mark__wording">
        <span className="brand-mark__title">
          <RootsToSoulWordmark />
        </span>
        <small className="brand-mark__tagline">
          <BotanicalStarO char="O" />RGANIC &bull; NATURE IN EVERY DROP
        </small>
      </span>
    </a>
  )
}
