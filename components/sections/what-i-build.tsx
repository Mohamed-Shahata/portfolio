"use client";

import { Store, LayoutDashboard, SlidersHorizontal } from "lucide-react";
import { SectionTitle } from "@/components/ui/section-title";
import { AnimatedCard } from "@/components/ui/animated-card";
import { useLocale } from "@/lib/i18n/locale-context";

const ICONS = [Store, LayoutDashboard, SlidersHorizontal];

export function WhatIBuild() {
  const { t } = useLocale();
  const items = t.services.items;

  return (
    <section
      id="services"
      className="relative scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          eyebrow={t.services.eyebrow}
          title={t.services.title}
          description={t.services.description}
        />

        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-14 md:grid-cols-3">
          {items.map((item, i) => {
            const Icon = ICONS[i];
            return (
              <AnimatedCard
                key={item.title}
                delay={i * 0.06}
                className="flex flex-col"
              >
                <div className="flex size-11 items-center justify-center rounded-xl bg-accent-soft text-accent transition-transform duration-300 group-hover:scale-110">
                  <Icon className="size-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.desc}
                </p>
              </AnimatedCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
