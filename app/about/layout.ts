import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "عنّا",
  description:
    "مواقع شيك لعرض المنتجات بطلب مباشر على واتساب ولوحة تحكم سهلة لأصحاب البراندات الصغيرة.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
