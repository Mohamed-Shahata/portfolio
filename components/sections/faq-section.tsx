"use client";

import { SectionTitle } from "@/components/ui/section-title";
import { FAQ } from "@/components/ui/faq";
import { useLocale } from "@/lib/i18n/locale-context";

export function FAQSection() {
  const { t } = useLocale();

  return (
    <section
      id="faq"
      className="relative scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <SectionTitle eyebrow={t.faq.eyebrow} title={t.faq.title} />
        <div className="mt-10 sm:mt-14">
          <FAQ items={[...t.faq.items]} />
        </div>
      </div>
    </section>
  );
}
