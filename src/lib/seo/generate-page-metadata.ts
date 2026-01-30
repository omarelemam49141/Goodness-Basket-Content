import type { Metadata } from "next";

export type LocalizedString = {
  ar: string;
  en: string;
};

export type GeneratePageMetadataOptions = {
  locale: "ar" | "en";
  title: LocalizedString;
  ogTitle?: LocalizedString;
  description: LocalizedString;
  image?: string;
};

const DEFAULT_OG_IMAGE = "/images/og-default.jpg";

export async function generatePageMetadata(
  options: GeneratePageMetadataOptions
): Promise<Metadata> {
  const {
    locale,
    title,
    ogTitle,
    description,
    image = DEFAULT_OG_IMAGE,
  } = options;

  const titleText = title[locale];
  const descriptionText = description[locale];
  const ogTitleText = ogTitle ? ogTitle[locale] : titleText;

  return {
    title: titleText,
    description: descriptionText,
    openGraph: {
      title: ogTitleText,
      description: descriptionText,
      images: [{ url: image }],
    },
  };
}
