import { DEFAULT_MENU } from '../data/menuData'
import { BRANCHES } from '../data/branches'

// Centralized branding configuration.
// Restaurant branches (e.g., mr-biryani, kailasam) customize this file, src/index.css,
// index.html, src/assets/brand/*, and customer-facing showcase pages while sharing all business logic.

export const BRAND = {
  restaurantCode: import.meta.env.VITE_RESTAURANT_CODE || 'MR_BIRYANI',
  name: 'Mr. BIRIYANI',
  shortName: 'Mr. Biriyani',
  tagline: 'House of Andhra Flavours',
  description:
    'Experience the authentic taste of Andhra and Hyderabadi cuisine. Fresh ingredients, aromatic spices and unforgettable biryani.',
  copyrightName: 'Mr. BIRIYANI',
  orderCtaText: 'Order Your Biryani',
  tone: 'dark',
  storage: {
    cartKey: 'mr-biriyani-cart',
    branchKey: 'mr-biryani-selected-branch',
  },
  contact: {
    citySubtitle: 'Find us in Bengaluru',
    address: 'BTM 1st Stage / Madiwala, Bengaluru, Karnataka, India.',
    phone: '+918884866644',
    phoneDisplay: '+91 88848 66644',
    email: 'Email details coming soon',
    hoursSummary: 'BTM Layout: 12:30 PM – 11:00 PM. All branch timings are on the Branches page.',
  },
  socials: [
    { name: 'Instagram', url: 'https://www.instagram.com/' },
    { name: 'Facebook', url: 'https://www.facebook.com/' },
    { name: 'YouTube', url: 'https://www.youtube.com/' },
  ],
  branchesFallback: BRANCHES,
  defaultMenu: DEFAULT_MENU,
  theme: {
    pageBg: 'bg-canvas text-foreground',
    surfaceBg: 'bg-surface',
    surfaceAltBg: 'bg-surface-raised',
    card: 'rounded-xl border border-accent/20 bg-surface p-4',
    cardStrong: 'rounded-2xl border border-theme p-5 shadow-lg bg-surface',
    panel: 'rounded-2xl border border-accent/25 bg-surface',
    borderAccent: 'border-accent/40',
    borderDivider: 'border-theme',
    textPrimary: 'text-foreground',
    textSecondary: 'text-secondary',
    textMuted: 'text-muted',
    textSubtle: 'text-subtle',
    accentText: 'text-accent-strong',
    accentTextBright: 'text-accent-strong',
    accentHover: 'hover:text-accent-hover',
    buttonPrimary:
      'rounded-lg bg-accent px-3 py-2 text-sm font-bold text-action hover:bg-accent-hover disabled:opacity-60',
    buttonPrimaryLarge:
      'rounded-lg bg-accent py-3.5 font-bold text-action transition hover:bg-accent-hover disabled:opacity-60',
    buttonGhost:
      'rounded-lg border border-theme px-3 py-2 text-sm text-secondary hover:border-accent disabled:opacity-60',
    ctaGradient:
      'border border-accent/50 bg-gradient-to-r from-[#E0B246] to-[#C39327] text-action shadow-[#D4A63A]/20',
    field:
      'w-full rounded-lg border border-theme bg-input px-3 py-2 text-foreground outline-none focus:border-focus',
    fieldLg:
      'w-full rounded-xl border border-theme bg-input px-4 py-3 text-foreground outline-none focus:border-focus',
    fieldAuth:
      'w-full rounded-lg border border-theme bg-input px-4 py-3.5 text-sm text-foreground outline-none transition placeholder:text-placeholder focus:border-focus',
    selectOption: '[&>option]:bg-surface [&>option]:text-foreground',
    badgePill: 'border-accent/50 bg-accent-soft text-accent-strong',
    badgeMuted: 'border-theme bg-surface-muted text-secondary',
    navbarBg: 'border-b border-accent/30 bg-canvas/95 backdrop-blur-xl',
    navbarLinkIdle: 'text-secondary hover:text-accent-hover',
    navbarLinkActive: 'text-accent-strong',
    mobileMenuBg: 'bg-surface',
    mobileNavActive: 'bg-accent-soft text-accent-strong',
    sidebarBg: 'bg-surface border-r border-accent/30',
    navActive: 'bg-accent text-action shadow-md shadow-[#D4A63A]/20 font-bold',
    navIdle: 'text-secondary hover:text-foreground hover:bg-surface-muted',
    cartCountBadge: 'bg-surface-inset text-accent-strong',
    footerBg: 'border-t border-accent/40 bg-canvas text-secondary',
    footerBar: 'bg-gradient-to-r from-[#321010] via-[#D4A63A] to-[#321010]',
    footerSocial:
      'border border-theme bg-surface text-secondary hover:border-accent hover:bg-accent hover:text-action',
    footerCopyrightBg: 'border-t border-theme bg-surface-inset text-subtle',
    noticeError: 'border-red-500/30 bg-red-500/10 text-red-200',
    noticeOk: 'border-green-500/30 bg-green-500/10 text-green-200',
    avatarBg: 'bg-accent-soft text-accent-strong',
    modalBg: 'bg-surface border border-accent/40 text-foreground',
    chipIdle: 'border-theme bg-surface-muted text-secondary hover:bg-surface-raised',
    chipActive: 'bg-accent text-action font-bold',
  },
}

export default BRAND
