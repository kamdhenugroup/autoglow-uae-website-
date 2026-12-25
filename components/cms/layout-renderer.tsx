import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/components/icon";
import {
  ArrowRight, CheckCircle2, Droplets, Eye, Shield, ShieldAlert, Sparkles, Sun, Wrench, Palette, Building, Key, Clock,
} from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Accordion, AccordionItem } from "@/components/ui/accordion";
import type { CmsList, CmsNode, CmsSection, CmsSlot } from "@/lib/cms-types";
import commercialHero from "@/src/assets/images/comm_res_clean_1785220614222.jpg";

// Pictures that ship inside the site's code, by the name the CMS stores for them.
const ASSETS: Record<string, typeof commercialHero> = { "asset:comm_res_clean_1785220614222.jpg": commercialHero };

// Icons an editor can pick for a card. The names match the CMS icon choices.
export const ICONS = { ArrowRight, CheckCircle2, Droplets, Eye, Shield, ShieldAlert, Sparkles, Sun, Wrench, Palette, Building, Key, Clock } as const;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const COMPONENTS: Record<string, any> = { ScrollReveal, Link, Image, Icon, Accordion, AccordionItem, ...ICONS };

type Scope = { slots: Map<string, CmsSlot>; lists: Map<string, CmsList> };

function scopeOf(slots: CmsSlot[] = [], lists: CmsList[] = []): Scope {
  return { slots: new Map(slots.map((s) => [s.key, s])), lists: new Map(lists.map((l) => [l.key, l])) };
}

function slotValue(scope: Scope, key: string): string {
  const s = scope.slots.get(key);
  if (!s) return "";
  if (s.kind === "image" && s.image && typeof s.image === "object" && s.image.url) return s.image.url;
  if (s.kind === "icon") return s.icon || s.value || "";
  return s.value ?? "";
}

// Editors write **bold**, *italic* and [link text](/link) in rich text; the layout keeps each one's styling.
function renderRich(text: string, inline: Record<string, { c?: string; p?: Record<string, unknown> }> = {}): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*([^*]+)\*\*|\*([^*]+)\*|\[([^\]]+)\]\(([^)\s]+)\)|\n/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1] !== undefined) {
      const st = inline.strong ?? inline.b ?? {};
      out.push(<strong key={i++} className={st.c || undefined} {...(st.p ?? {})}>{m[1]}</strong>);
    } else if (m[2] !== undefined) {
      const st = inline.em ?? inline.i ?? {};
      out.push(<em key={i++} className={st.c || undefined} {...(st.p ?? {})}>{m[2]}</em>);
    } else if (m[3] !== undefined) {
      const href = m[4];
      const internal = href.startsWith("/");
      const st = (internal ? inline.Link ?? inline.a : inline.a ?? inline.Link) ?? {};
      out.push(
        internal ? (
          <Link key={i++} href={href} className={st.c || undefined} {...(st.p ?? {})}>{m[3]}</Link>
        ) : (
          <a key={i++} href={href} className={st.c || undefined} {...(st.p ?? {})}>{m[3]}</a>
        ),
      );
    } else {
      out.push(<br key={i++} />);
    }
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function firstSlotKey(node: CmsNode | undefined): string | undefined {
  if (!node || typeof node === "string") return undefined;
  if (node.s) return node.s;
  for (const k of node.k ?? []) {
    const found = firstSlotKey(k);
    if (found) return found;
  }
  return undefined;
}

function renderNode(node: CmsNode, scope: Scope, key?: number): ReactNode {
  if (typeof node === "string") return node;
  if ("s" in node && node.s) return `${node.pre ?? ""}${slotValue(scope, node.s)}${node.post ?? ""}`;
  if ("list" in node && node.list) {
    const list = scope.lists.get(node.list);
    if (list) return list.items.map((item, i) => renderNode(node.item!, scopeOf(item.slots, item.lists), i));
    // a simple list kept as one text, one item per line
    const lines = scope.slots.get(node.list);
    const itemKey = firstSlotKey(node.item);
    if (lines?.kind !== "lines" || !itemKey) return null;
    return (lines.value ?? "")
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean)
      .map((line, i) => renderNode(node.item!, scopeOf([{ key: itemKey, kind: "text", value: line }]), i));
  }
  if ("icon" in node && node.icon) {
    const name = slotValue(scope, node.icon) as keyof typeof ICONS;
    const IconCmp = ICONS[name] ?? ICONS.CheckCircle2;
    return <IconCmp key={key} className={node.c || undefined} {...(node.p ?? {})} />;
  }
  const el = node as Exclude<CmsNode, string> & { t: string };
  const Tag = COMPONENTS[el.t] ?? el.t;
  const given: Record<string, unknown> = { ...(el.p ?? {}) };
  if (el.c !== undefined) given.className = el.c;
  for (const [prop, slot] of Object.entries(el.ps ?? {})) {
    const v = slotValue(scope, slot);
    given[prop] = prop === "src" && ASSETS[v] ? ASSETS[v] : v;
  }
  // keep the attribute order of the original markup
  const props: Record<string, unknown> = {};
  for (const name of el.ao ?? []) {
    const k = name === "className" ? "className" : name;
    if (k in given) props[k] = given[k];
  }
  Object.assign(props, given);
  if (key !== undefined) props.key = key;
  let children: ReactNode = undefined;
  if (el.rich) children = renderRich(slotValue(scope, el.rich), el.inline);
  else if (el.k) {
    const kids = el.k.map((k, i) => renderNode(k, scope, i));
    children = kids.length === 1 ? kids[0] : kids;
  }
  return children === undefined ? <Tag {...props} /> : <Tag {...props}>{children}</Tag>;
}

export function CmsSections({ sections }: { sections: CmsSection[] }) {
  return <>{sections.map((s, i) => renderNode(s.layout, scopeOf(s.slots, s.lists), i))}</>;
}
