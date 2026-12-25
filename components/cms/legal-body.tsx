"use client";

import ReactMarkdown from "react-markdown";
import { motion } from "motion/react";
import { EmailLink } from "@/components/email-link";
import { useLanguage } from "@/components/language-provider";

type Legal = { titleEn?: string; titleAr?: string; updatedEn?: string; updatedAr?: string; bodyEn?: string; bodyAr?: string };

/** Privacy and Terms: English and Arabic text from the CMS, shown in the visitor's language. */
export function LegalBody({ legal }: { legal: Legal }) {
  const { language } = useLanguage();
  const isRtl = language === "ar";
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 md:py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-8"
      >
        <div className="border-b border-border pb-8">
          <h1 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-4">
            {isRtl ? legal.titleAr : legal.titleEn}
          </h1>
          <p className="text-sm font-mono text-muted uppercase tracking-wider">
            {isRtl ? legal.updatedAr : legal.updatedEn}
          </p>
        </div>

        <div className={`prose dark:prose-invert max-w-none text-foreground/80 leading-relaxed space-y-6 ${isRtl ? "text-right font-sans" : "text-left"}`}>
          <ReactMarkdown
            components={{
              h2: ({ children }) => (
                <h2 className="font-display text-xl md:text-2xl font-semibold text-foreground mt-8 mb-4">{children}</h2>
              ),
              a: ({ href, children }) =>
                href?.startsWith("mailto:") ? (
                  <EmailLink email={href.slice(7)} className="text-accent underline" />
                ) : href && /^https?:/.test(href) ? (
                  <a href={href} target="_blank" rel="noopener noreferrer" className="text-accent underline">{children}</a>
                ) : (
                  <a href={href} className="text-accent underline">{children}</a>
                ),
            }}
          >
            {(isRtl ? legal.bodyAr : legal.bodyEn) || ""}
          </ReactMarkdown>
        </div>
      </motion.div>
    </div>
  );
}
