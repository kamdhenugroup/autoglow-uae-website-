/** Arabic pages: the language and direction are in the page source, before any script runs. */
export default function ArabicLayout({ children }: { children: React.ReactNode }) {
  return <div lang="ar" dir="rtl">{children}</div>;
}
