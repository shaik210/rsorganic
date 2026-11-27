'use client'

import React from 'react'
import { cn } from '@/lib/utils'

/**
 * Centered 4-Point Botanical Star / Seed Diamond
 * Embedded neatly inside the counter (hollow center) of capital "O"
 */
export function BotanicalStarO({
  char = 'O',
  className,
  inverted = false,
}: {
  char?: string
  className?: string
  inverted?: boolean
}) {
  return (
    <span className={cn('botanical-glyph botanical-glyph--o', className)} aria-label={char}>
      <span className="botanical-char" aria-hidden="true">{char}</span>
      <svg
        className={cn('botanical-star-seed', inverted && 'botanical-star-seed--inverted')}
        viewBox="0 0 16 16"
        fill="currentColor"
        aria-hidden="true"
      >
        {/* Elegant 4-point concave star/diamond matching the emblem */}
        <path d="M8 1.5 C8 5, 5.5 8, 1.5 8 C5.5 8, 8 11, 8 14.5 C8 11, 10.5 8, 14.5 8 C10.5 8, 8 5, 8 1.5 Z" />
      </svg>
    </span>
  )
}

/**
 * Botanical Sprout Letter (e.g. resting on top of "o", "a", or "u")
 * Inspired by Tashcö's signature "ö" umlaut / diacritic detail
 */
export function BotanicalSproutChar({
  char = 'o',
  className,
  inverted = false,
}: {
  char?: string
  className?: string
  inverted?: boolean
}) {
  return (
    <span className={cn('botanical-glyph botanical-glyph--sprout', className)} aria-label={char}>
      <span className="botanical-char" aria-hidden="true">{char}</span>
      <svg
        className={cn('botanical-sprout-leaf', inverted && 'botanical-sprout-leaf--inverted')}
        viewBox="0 0 24 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {/* Balanced botanical sprout anchored at x=10, y=18 */}
        <path
          d="M10 18 C12 12.5, 16 8.5, 20 5 C19 10.5, 16 14.5, 12.5 17.5 Z"
          className="sprout-fill"
        />
        <path d="M10 18 Q 14 12, 18 7" className="sprout-stem" strokeWidth="1.2" />
        <path d="M11 14.5 C9 13, 8.5 11, 9 9.5 C11 10.5, 11.5 12, 11.7 13.5" className="sprout-bud" strokeWidth="1.2" />
      </svg>
    </span>
  )
}

/**
 * Botanical Leaf Tittle
 * Replaces the dot over the lowercase "i" with a tilted golden botanical drop / leaf
 */
export function BotanicalLeafI({
  className,
  inverted = false,
}: {
  className?: string
  inverted?: boolean
}) {
  return (
    <span className={cn('botanical-glyph botanical-glyph--i', className)} aria-label="i">
      <span className="botanical-char" aria-hidden="true">&#305;</span> {/* dotless small i */}
      <svg
        className={cn('botanical-leaf-dot', inverted && 'botanical-leaf-dot--inverted')}
        viewBox="0 0 14 16"
        fill="currentColor"
        aria-hidden="true"
      >
        {/* Botanical leaf droplet replacing the tittle */}
        <path d="M7 1 C4 4, 3 8, 6.5 12 C10 8, 9.5 4, 7 1 Z" />
      </svg>
    </span>
  )
}

/**
 * Styled "Roots to Soul" Wordmark with signature botanical typography
 */
export function RootsToSoulWordmark({
  className,
  inverted = false,
}: {
  className?: string
  inverted?: boolean
}) {
  return (
    <span className={cn('roots-to-soul-wordmark', inverted && 'roots-to-soul-wordmark--inverted', className)}>
      Roots to S<BotanicalSproutChar char="o" inverted={inverted} />ul
    </span>
  )
}

/**
 * Styled "RS ORGANIC" Wordmark with star-seed embedded inside "O"
 */
export function RsOrganicWordmark({
  className,
  inverted = false,
}: {
  className?: string
  inverted?: boolean
}) {
  return (
    <span className={cn('rs-organic-wordmark', inverted && 'rs-organic-wordmark--inverted', className)}>
      RS <BotanicalStarO char="O" inverted={inverted} />RGAN<BotanicalLeafI inverted={inverted} />C
    </span>
  )
}

/**
 * Reusable <BrandWordmark /> Component
 * Supports multiple layouts for navbar, footer, badges, and headings
 */
export function BrandWordmark({
  variant = 'full',
  inverted = false,
  className,
}: {
  variant?: 'full' | 'rs-organic' | 'roots-to-soul' | 'badge'
  inverted?: boolean
  className?: string
}) {
  if (variant === 'rs-organic') {
    return <RsOrganicWordmark className={className} inverted={inverted} />
  }

  if (variant === 'roots-to-soul') {
    return <RootsToSoulWordmark className={className} inverted={inverted} />
  }

  if (variant === 'badge') {
    return (
      <span className={cn('brand-wordmark-badge', inverted && 'brand-wordmark-badge--inverted', className)}>
        <span className="brand-wordmark-badge__eyebrow">
          <BotanicalStarO char="O" inverted={inverted} />RGANIC
        </span>
        <span className="brand-wordmark-badge__sep">•</span>
        <span className="brand-wordmark-badge__motto">NATURE IN EVERY DROP</span>
      </span>
    )
  }

  // Default: Full Brand Header Wordmark
  return (
    <span className={cn('brand-wordmark', inverted && 'brand-wordmark--inverted', className)}>
      <span className="brand-wordmark__primary">
        <RootsToSoulWordmark inverted={inverted} />
      </span>
      <small className="brand-wordmark__secondary">
        <BotanicalStarO char="O" inverted={inverted} />RGANIC &bull; NATURE IN EVERY DROP
      </small>
    </span>
  )
}
