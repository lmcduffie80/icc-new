'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Truck,
  ClipboardList,
  ShoppingCart,
  FileCheck,
  Code2,
  FileText,
  Factory,
  ArrowRight,
  ChevronDown,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';

/* ─── Data ─── */

interface ServiceItem {
  title: string;
  icon: LucideIcon;
  description: string;
  badge?: string;
}

const services: ServiceItem[] = [
  {
    title: 'Supply Chain Support',
    icon: Truck,
    description:
      'Optimize your crop input supply chain from manufacturer to applicator. We analyze sourcing relationships, logistics flows, and inventory positioning to reduce costs, shorten lead times, and eliminate out-of-stock events at critical points in the season.',
  },
  {
    title: 'Production Planning',
    icon: ClipboardList,
    description:
      'Build a production plan that aligns with seasonal demand, supplier lead times, and working capital constraints. We help you forecast volume by SKU, establish fill-rate targets, and create actionable plans your operations team can execute with confidence.',
  },
  {
    title: 'Procurement',
    icon: ShoppingCart,
    description:
      'Negotiate better terms, consolidate vendors, and structure purchasing programs that protect margin. Our specialists understand distributor rebate structures, forward-pricing programs, and the seasonal dynamics that drive cost in the ag inputs market.',
  },
  {
    title: 'End of Campaign Reconciliation',
    icon: FileCheck,
    description:
      'Once a production campaign closes, every unit needs to be accounted for. We reconcile finished goods, raw material usage, and inventory variances against the campaign plan — identifying discrepancies, resolving shortages, and producing the clean inventory records your team needs to close the books and plan the next run.',
  },
  {
    title: 'Product Registration',
    icon: FileText,
    description:
      'Navigate EPA, state lead agency, and specialty registrations with experienced support. We manage the documentation, submission timelines, and agency correspondence required to register new products or maintain existing labels — keeping your portfolio compliant and market-ready.',
  },
  {
    title: 'Manufacturing Process Build',
    icon: Factory,
    description:
      'Design and stand up crop input manufacturing operations from the ground up (greenfield) or modernize and expand an existing facility (brownfield). We guide you through process engineering, equipment selection, facility layout, regulatory readiness, and operational commissioning — so your plant runs efficiently from day one.',
  },
  {
    title: 'Software Design',
    icon: Code2,
    badge: 'In partnership with Agrovus',
    description:
      'Purpose-built software for agricultural operations, designed by people who understand your workflows. In partnership with Agrovus, we design and build tools — from order management and grower portals to regulatory tracking and reporting dashboards — that fit the way your business actually operates.',
  },
];

/* ─── Individual card ─── */

function ServiceCard({ title, icon: Icon, description, badge, contactHref }: ServiceItem & { contactHref: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={cn(
        'flex flex-col rounded-xl border-2 bg-card transition-all duration-200',
        open
          ? 'border-primary/50 shadow-md'
          : 'border-border hover:border-primary/30 hover:shadow-sm',
      )}
    >
      {/* Header — always visible, clickable */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-start gap-4 p-5 text-left"
        aria-expanded={open}
      >
        <div
          className={cn(
            'mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors duration-200',
            open ? 'bg-primary/15 text-primary' : 'bg-muted text-muted-foreground',
          )}
        >
          <Icon className="h-5 w-5" />
        </div>

        <div className="flex-1 min-w-0">
          <p className="font-semibold leading-snug">{title}</p>
          {badge && (
            <p className="mt-0.5 text-xs font-medium text-primary">{badge}</p>
          )}
        </div>

        <ChevronDown
          className={cn(
            'mt-0.5 h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200',
            open && 'rotate-180',
          )}
        />
      </button>

      {/* Expandable body */}
      <div
        className={cn(
          'grid transition-all duration-300 ease-in-out',
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
        )}
      >
        <div className="overflow-hidden">
          <div className="border-t border-border/50 px-5 pb-5 pt-4">
            <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
            <Link
              href={contactHref}
              className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              Get in touch <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Grid ─── */

export function ServicesGrid() {
  const pathname = usePathname();
  const tenantSlug = pathname.split('/').filter(Boolean)[0] ?? 'icc';
  const contactHref = `/${tenantSlug}/contact`;

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {services.map((service) => (
        <ServiceCard key={service.title} {...service} contactHref={contactHref} />
      ))}
    </div>
  );
}
