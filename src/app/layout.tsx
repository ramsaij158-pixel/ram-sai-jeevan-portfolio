import type { Metadata, Viewport } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "./globals.css";

const title = "Paluvadi Ram Sai Jeevan | AI & Data Science Portfolio";
const description =
  "Explore Paluvadi Ram Sai Jeevan’s AI and Data Science portfolio: e-commerce intelligence, engine predictive maintenance, customer churn prediction, and expense forecasting.";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl ?? "http://localhost:3000"),
  ...(siteUrl ? { alternates: { canonical: "/" } } : {}),
  title,
  description,
  authors: [{ name: "Paluvadi Ram Sai Jeevan" }],
  keywords: [
    "Paluvadi Ram Sai Jeevan",
    "AI",
    "Data Science",
    "Machine Learning",
    "Portfolio",
  ],
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_US",
    siteName: "Ram Sai Jeevan — Portfolio",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = {
  themeColor: "#080b16",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
