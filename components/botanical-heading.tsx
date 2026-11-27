'use client'

import React, { type ElementType, type ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { BotanicalSproutChar, BotanicalStarO } from './brand-wordmark'

/**
 * Convenience Botanical Word Accents
 */
export function BotanicalSoul({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="botanical-word">
      S<BotanicalSproutChar char="o" inverted={inverted} />ul
    </span>
  )
}

export function BotanicalNature({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="botanical-word">
      N<BotanicalSproutChar char="a" inverted={inverted} />ture
    </span>
  )
}

export function BotanicalOrganic({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="botanical-word">
      <BotanicalStarO char="O" inverted={inverted} />rganic
    </span>
  )
}

/**
 * Reusable <BotanicalHeading> Component
 * Applies signature Fraunces typography with bespoke botanical accents
 */
export function BotanicalHeading({
  as: Component = 'h2',
  children,
  className,
  inverted = false,
  ...props
}: {
  as?: ElementType
  children: ReactNode
  className?: string
  inverted?: boolean
  [key: string]: any
}) {
  return (
    <Component
      className={cn('botanical-heading', inverted && 'botanical-heading--inverted', className)}
      {...props}
    >
      {children}
    </Component>
  )
}
