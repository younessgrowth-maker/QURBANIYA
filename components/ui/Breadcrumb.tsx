import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { localeHref, type Locale } from "@/lib/i18n";
import { UI } from "@/lib/ui-strings";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

export default function Breadcrumb({
  items,
  locale = "fr",
}: {
  items: BreadcrumbItem[];
  locale?: Locale;
}) {
  return (
    <nav
      aria-label={UI[locale].guide.breadcrumb}
      className="flex items-center gap-1.5 text-sm text-text-muted-light font-inter mb-6 flex-wrap"
    >
      <Link href={localeHref("/", locale)} className="flex items-center gap-1 hover:text-gold transition-colors">
        <Home size={14} />
        <span className="sr-only">{UI[locale].home}</span>
      </Link>
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-1.5">
          <ChevronRight size={12} className="text-text-muted-light/50 rtl:rotate-180" />
          {item.href ? (
            <Link href={item.href} className="hover:text-gold transition-colors">
              {item.label}
            </Link>
          ) : (
            <span className="text-text-primary font-medium">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
