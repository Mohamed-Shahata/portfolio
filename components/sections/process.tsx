"use client";

import { Handshake, Palette, Wrench, Rocket } from "lucide-react";
import { SectionTitle } from "@/components/ui/section-title";
import { Timeline } from "@/components/ui/timeline";
import { useLocale } from "@/lib/i18n/locale-context";

const ICONS = [Handshake, Palette, Wrench, Rocket];

export function Process() {
  const { t } = useLocale();
  const steps = t.process.steps.map((s, i) => ({
    ...s,
    icon: ICONS[i] ?? Handshake,
  }));

  return (
    <section
      id="process"
      className="relative scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          eyebrow={t.process.eyebrow}
          title={t.process.title}
          description={t.process.description}
        />

        <div className="mt-10 sm:mt-14">
          <Timeline steps={steps} />
        </div>
      </div>
    </section>
  );
}
