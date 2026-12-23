// Shapes of the content the website reads from the CMS.
export type CmsMedia = { url?: string; alt?: string; width?: number; height?: number } | null;

export type CmsSlot = {
  key: string;
  label?: string;
  kind: "text" | "rich" | "link" | "image" | "icon" | "iconify" | "lines";
  icon?: string | null;
  value?: string | null;
  image?: CmsMedia | number | string;
};

export type CmsList = { key: string; label?: string; items: { slots: CmsSlot[]; lists?: CmsList[] }[] };

export type CmsNode =
  | string
  | {
      t?: string;
      c?: string;
      p?: Record<string, unknown>;
      ps?: Record<string, string>;
      ao?: string[];
      k?: CmsNode[];
      s?: string;
      pre?: string;
      post?: string;
      list?: string;
      item?: CmsNode;
      icon?: string;
      rich?: string;
      inline?: Record<string, { c?: string; p?: Record<string, unknown> }>;
    };

export type CmsSection = { key: string; label?: string; layout: CmsNode; slots: CmsSlot[]; lists: CmsList[] };

export type CmsSeo = {
  title?: string | null;
  description?: string | null;
  image?: CmsMedia | number | string;
  noindex?: boolean | null;
  canonical?: string | null;
};

export type CmsService = {
  slug: string;
  title: string;
  seo?: CmsSeo;
  schemaName?: string | null;
  schemaDescription?: string | null;
  sections: CmsSection[];
};

export type CmsPage = {
  slug: string;
  title: string;
  rootClass?: string | null;
  seo?: CmsSeo;
  sections: CmsSection[];
  sectionsAr?: CmsSection[];
  legal?: {
    titleEn?: string; titleAr?: string; updatedEn?: string; updatedAr?: string; bodyEn?: string; bodyAr?: string;
  } | null;
};
