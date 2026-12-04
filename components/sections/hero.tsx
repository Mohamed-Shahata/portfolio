"use client";

import { motion } from "framer-motion";
import { MessageCircle, ArrowDown, Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { GradientText } from "@/components/ui/gradient-text";
import { useLocale } from "@/lib/i18n/locale-context";
import { getWhatsAppUrl } from "@/lib/whatsapp";

export function Hero() {
  const { t } = useLocale();

  return (
    <section className="relative flex min-h-[85svh] items-center justify-center px-4 pb-12 pt-24 sm:min-h-screen sm:px-6 sm:pb-0 sm:pt-16">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center sm:gap-8">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-muted"
        >
          <Sparkles className="size-3.5 text-accent" />
          {t.hero.badge}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          className="text-3xl font-semibold leading-[1.25] tracking-tight sm:text-5xl md:text-6xl"
        >
          {t.hero.titleLine1}{" "}
          <GradientText>{t.hero.titleGradient}</GradientText>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="max-w-2xl text-sm leading-relaxed text-muted sm:text-lg"
        >
          {t.hero.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
          className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
        >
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
            <MessageCircle className="size-4.5" />
            {t.hero.ctaWhatsapp}
          </a>
          <a
            href="#packages"
            className={buttonVariants({
              variant: "outline",
              size: "lg",
              className: "w-full sm:w-auto",
            })}
          >
            {t.hero.ctaPackages}
            <ArrowDown className="size-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
