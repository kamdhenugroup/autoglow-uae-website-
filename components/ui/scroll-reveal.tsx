import type { HTMLAttributes, ReactNode } from "react";

interface ScrollRevealProps extends HTMLAttributes<HTMLElement> {
  as?: "div" | "section";
  delay?: number;
  children?: ReactNode;
}

/**
 * A block that eases in when scrolled to. It is in the page and readable from the first paint;
 * RevealObserver only hides blocks that start below the screen, just before they are reached.
 */
export function ScrollReveal({ children, className = "", delay = 0, as: Tag = "div", style, ...props }: ScrollRevealProps) {
  return (
    <Tag data-reveal="" className={className} style={delay ? { ...style, transitionDelay: `${delay}s` } : style} {...props}>
      {children}
    </Tag>
  );
}
