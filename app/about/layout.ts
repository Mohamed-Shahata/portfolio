import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Sleek product showcase websites with WhatsApp ordering and easy dashboards for small and growing brands.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
