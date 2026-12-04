"use client";

import { Smartphone, LayoutDashboard, MessageCircle, ArrowDown } from "lucide-react";
import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { SectionTitle } from "@/components/ui/section-title";
import { Timeline } from "@/components/ui/timeline";
import { buttonVariants } from "@/components/ui/button";
import { useLocale } from "@/lib/i18n/locale-context";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const JOURNEY_ICONS = [Smartphone, LayoutDashboard, MessageCircle];

export default function AboutPage() {
  const { t } = useLocale();
  const a = t.about;

  return (
    <>
      <Navbar />
      <main className="relative flex-1 px-4 pb-20 pt-28 sm:px-6 sm:pb-24 sm:pt-32">
        <div className="mx-auto max-w-3xl">
          <SectionTitle eyebrow={a.eyebrow} title={a.title} align="left" />
          <p className="mt-6 text-sm leading-relaxed text-muted sm:text-lg">
            {a.intro}
          </p>

          <section className="mt-12 sm:mt-16">
            <h2 className="text-lg font-semibold text-foreground sm:text-xl">
              {a.journeyTitle}
            </h2>
            <div className="mt-8">
              <Timeline
                steps={a.journey.map((step, i) => ({
                  icon: JOURNEY_ICONS[i] ?? Smartphone,
                  title: step.title,
                  description: step.description,
                }))}
              />
            </div>
          </section>

          <section className="mt-12 rounded-2xl border border-border bg-surface p-6 sm:mt-16 sm:p-8">
            <h2 className="text-lg font-semibold text-foreground sm:text-xl">
              {a.approachTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              {a.approach}
            </p>
          </section>

          <section className="mt-12 text-center sm:mt-16">
            <h2 className="text-lg font-semibold text-foreground sm:text-xl">
              {a.ctaTitle}
            </h2>
            <p className="mt-2 text-sm text-muted sm:text-base">
              {a.ctaDescription}
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={getWhatsAppUrl(t.hero.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({
                  variant: "gradient",
                  size: "lg",
                  className: "w-full sm:w-auto",
                })}
              >
                <MessageCircle className="size-4" />
                {t.contact.whatsappBtn}
              </a>
              <Link
                href="/#packages"
                className={buttonVariants({
                  variant: "outline",
                  size: "lg",
                  className: "w-full sm:w-auto",
                })}
              >
                <ArrowDown className="size-4" />
                {t.hero.ctaPackages}
              </Link>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
