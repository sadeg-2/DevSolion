import { Metadata } from "next";

interface SEOConfig {
  title: string;
  description: string;
  url?: string;
}

export function generateMetadata({
  title,
  description,
  url,
}: SEOConfig): Metadata {
  const siteTitle = title ? `${title} | DevSolion` : "DevSolion";
  const siteUrl = url || "https://devsolion.com";

  return {
    title: siteTitle,
    description,
    openGraph: {
      title: siteTitle,
      description,
      url: siteUrl,
      siteName: "DevSolion",
      type: "website",
      images: [
        {
          url: `${siteUrl}/og-image.jpg`,
          width: 1200,
          height: 630,
          alt: title || "DevSolion",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: siteTitle,
      description,
      images: [`${siteUrl}/og-image.jpg`],
    },
    alternates: {
      canonical: siteUrl,
    },
  };
}

export const defaultMetadata: Metadata = {
  title: {
    default: "DevSolion - Modern Software Development Company",
    template: "%s | DevSolion",
  },
  description:
    "We build cutting-edge web and mobile applications, cloud solutions, and AI-powered products. Transform your business with DevSolion.",
  keywords: [
    "software development",
    "web development",
    "mobile apps",
    "cloud solutions",
    "AI development",
    "UI/UX design",
  ],
  authors: [{ name: "DevSolion" }],
  creator: "DevSolion",
  publisher: "DevSolion",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://devsolion.com",
    siteName: "DevSolion",
    images: [
      {
        url: "https://devsolion.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "DevSolion - Modern Software Development Company",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@devsolion",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
  },
};
