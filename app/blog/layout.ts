import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Practical tips for small brand owners to showcase products online and get WhatsApp orders.",
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
