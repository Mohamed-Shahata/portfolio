import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "المقالات",
  description:
    "نصائح وأفكار عملية لأصحاب البراندات الصغيرة لعرض منتجاتهم أونلاين واستقبال الطلبات على واتساب.",
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
