/**
 * An email address that stays readable in the page source. Cloudflare otherwise swaps it for a
 * /cdn-cgi/l/email-protection link, which search engines follow to a "page not found".
 */
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export function EmailLink({ email, className = "" }: { email: string; className?: string }) {
  const e = esc(email);
  return (
    <span
      dangerouslySetInnerHTML={{
        __html: `<!--email_off--><a href="mailto:${e}" class="${esc(className)}">${e}</a><!--/email_off-->`,
      }}
    />
  );
}
