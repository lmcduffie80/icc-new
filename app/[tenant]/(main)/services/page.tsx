import { Button } from '@/components/ui/button';
import { ServicesGrid } from '@/components/service-card';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Services | Innovative CropCare',
  description:
    'Agricultural operations consulting through Innovative CropCare, LLC — supply chain, production planning, procurement, end of campaign reconciliation, product registration, and software design in partnership with Agrovus.',
};

export default function ServicesPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative flex min-h-[60vh] items-center justify-center overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Image
            src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=2070&auto=format&fit=crop"
            alt="Corn field at sunrise"
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/55" />
        </div>
        <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary-foreground/70">
            Innovative CropCare, LLC
          </p>
          <h1 className="mb-6 text-balance leading-tight text-white">
            Agricultural Operations Services
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-white/90">
            End-to-end operational support for crop input businesses — from supply chain
            strategy to regulatory compliance and custom software.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 text-center">
            <h2 className="mb-4">What We Offer</h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Innovative CropCare brings deep agricultural industry expertise to every
              engagement, helping companies operate more efficiently, stay compliant,
              and grow with confidence.
            </p>
          </div>

          <ServicesGrid />
        </div>
      </section>

      {/* Why Innovative CropCare */}
      <section className="border-t border-border/40 bg-muted/20 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="mb-6">Why Innovative CropCare?</h2>
              <p className="mb-4 text-muted-foreground">
                Innovative CropCare, LLC was built by agriculture industry veterans who
                have lived the operational challenges of crop input distribution
                firsthand. We don&apos;t offer generic consulting — every recommendation
                is grounded in real-world experience across seed, chemical, and
                fertilizer channels.
              </p>
              <p className="mb-4 text-muted-foreground">
                Whether you need a full seasonal operations partner or targeted expertise
                for a specific initiative, our team scales to meet you where you are.
                We work alongside your internal teams to deliver measurable results, not
                just reports.
              </p>
              <p className="text-muted-foreground">
                Our clients range from regional distributors to national manufacturers,
                all with one thing in common: a need for operational precision in a
                complex, season-driven business.
              </p>
            </div>
            <div className="relative h-[400px] overflow-hidden rounded-lg">
              <Image
                src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=2070&auto=format&fit=crop"
                alt="Precision agriculture and crop management"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-4">Ready to Work with Innovative CropCare?</h2>
          <p className="mb-8 text-muted-foreground">
            Tell us about your operation and we&apos;ll identify where we can help most.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" asChild>
              <Link href="/contact">Get in Touch</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/about">About Innovative CropCare</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

