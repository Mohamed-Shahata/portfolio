"use client";

import { CheckCircle2, Info, MessageCircle, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/section-title";
import { buttonVariants } from "@/components/ui/button";
import { useLocale } from "@/lib/i18n/locale-context";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export function Packages() {
  const { t } = useLocale();

  return (
    <section
      id="packages"
      className="relative scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          eyebrow={t.packages.eyebrow}
          title={t.packages.title}
          description={t.packages.description}
        />

        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-14 lg:grid-cols-3 lg:items-stretch">
          {t.packages.items.map((pkg, i) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.07, ease: "easeOut" }}
              className={cn(
                "relative flex flex-col justify-between rounded-2xl border bg-surface p-6 transition-colors duration-300",
                pkg.featured
                  ? "border-accent/60 bg-surface-hover shadow-[0_0_40px_rgba(99,102,241,0.12)]"
                  : "border-border hover:border-border-hover",
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-semibold text-foreground">
                    {pkg.name}
                  </h3>
                  {pkg.featured && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-accent-soft px-3 py-1 text-[11px] font-medium text-accent">
                      <Sparkles className="size-3" />
                      {t.packages.recommendedBadge}
                    </span>
                  )}
                </div>

                <div className="mt-4">
                  <span className="text-3xl font-bold tracking-tight gradient-text">
                    {pkg.price}
                  </span>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {pkg.description}
                </p>

                <ul className="mt-6 flex flex-col gap-3 border-t border-border pt-5">
                  {pkg.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-foreground"
                    >
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-2">
                <a
                  href={getWhatsAppUrl(pkg.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({
                    variant: pkg.featured ? "gradient" : "outline",
                    size: "lg",
                    className: "h-12 w-full",
                  })}
                >
                  <MessageCircle className="size-4.5" />
                  {t.packages.cta}
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="mx-auto mt-8 flex max-w-3xl items-start gap-3 rounded-2xl border border-border bg-surface/80 px-4 py-4 text-xs leading-relaxed text-muted sm:px-6 sm:text-sm"
        >
          <Info className="mt-0.5 size-4 shrink-0 text-accent" />
          <p>{t.packages.note}</p>
        </motion.div>
      </div>
    </section>
  );
}
