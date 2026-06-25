import type { LucideIcon } from "lucide-react"

export type NavItem = {
  label: string
  href: string
  external?: boolean
  children?: NavItem[]
}

export type SiteConfig = {
  name: string
  description: string
  url: string
}

export type FeatureItem = {
  icon: LucideIcon
  title: string
  description: string
}

export type TechItem = {
  name: string
  version?: string
}

export type FooterLink = {
  label: string
  href: string
  external?: boolean
}

export type FooterLinks = Record<string, FooterLink[]>
