import Link from "next/link"
import { Zap, Globe, ExternalLink } from "lucide-react"

import { Separator } from "@/components/ui/separator"
import { SITE_CONFIG } from "@/lib/constants"
import type { FooterLinks } from "@/types"

const FOOTER_LINKS: FooterLinks = {
  제품: [
    { label: "기능", href: "/#features" },
    { label: "기술 스택", href: "/#tech-stack" },
  ],
  리소스: [
    { label: "Next.js 문서", href: "https://nextjs.org/docs", external: true },
    { label: "shadcn/ui", href: "https://ui.shadcn.com", external: true },
    { label: "Tailwind CSS", href: "https://tailwindcss.com", external: true },
  ],
}

const SOCIAL_LINKS = [
  { label: "GitHub", href: "https://github.com", icon: Globe },
  { label: "X (Twitter)", href: "https://twitter.com", icon: ExternalLink },
]

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* 브랜드 */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 font-semibold">
              <Zap className="size-5 text-primary" />
              <span>{SITE_CONFIG.name}</span>
            </Link>
            <p className="mt-2 max-w-xs text-sm text-muted-foreground">
              {SITE_CONFIG.description}
            </p>
            <div className="mt-4 flex gap-2">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  <social.icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {/* 링크 그룹 */}
          {Object.entries(FOOTER_LINKS).map(([group, links]) => (
            <div key={group}>
              <h3 className="text-sm font-medium">{group}</h3>
              <ul className="mt-3 space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="my-6" />

        <p className="text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} {SITE_CONFIG.name}. Next.js 16 + React 19 + Tailwind CSS v4로 제작되었습니다.
        </p>
      </div>
    </footer>
  )
}
