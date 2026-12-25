import dynamic from "next/dynamic";
import type { SVGProps } from "react";
import { ICONS } from "@/lib/icons.generated";

// Only for an icon picked in the CMS that is not in the built-in set yet.
const RemoteIcon = dynamic(() => import("@iconify/react").then((m) => m.Icon));

/** An icon drawn straight into the page. Same names and props as Iconify. */
export function Icon({ icon, ...props }: { icon: string } & Omit<SVGProps<SVGSVGElement>, "ref">) {
  const data = ICONS[icon];
  if (!data) return <RemoteIcon icon={icon} className={props.className} />;
  const [viewBox, body] = data;
  const label = props["aria-label"];
  const a11y = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  if (viewBox.startsWith("/")) {
    // a detailed logo kept as a file: a one-colour one takes the text colour, a coloured one is a picture
    const mask = `url(${viewBox}) center / contain no-repeat`;
    return (
      <span
        className={`inline-block ${props.className ?? ""}`}
        style={body === "mono" ? { background: "currentColor", mask, WebkitMask: mask } : { background: mask }}
        {...a11y}
      />
    );
  }
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1em"
      height="1em"
      viewBox={viewBox}
      {...a11y}
      {...props}
      dangerouslySetInnerHTML={{ __html: body }}
    />
  );
}
