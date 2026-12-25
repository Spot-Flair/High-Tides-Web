import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Andika, Jost } from "next/font/google";
import localFont from "next/font/local";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import ChatButton from "@/components/layout/ChatButton";
import Providers from "@/components/layout/Providers";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import Splash from "@/components/layout/Splash";
import { site } from "@/data/site";

const heading = Jost({ subsets: ["latin"], variable: "--font-heading" });
const body = Andika({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-body" });
const script = localFont({ src: "../assets/fonts/tides-script-600.woff2", weight: "600", variable: "--font-script" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s - ${site.name}` },
  description: site.description,
  openGraph: { type: "website", siteName: site.name, title: site.title, description: site.description },
};

export const viewport: Viewport = { themeColor: "#225d5c" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable} ${script.variable}`} data-scroll-behavior="smooth">
      <body>
        <AppRouterCacheProvider options={{ enableCssLayer: true }}>
          <Providers>
            <Splash />
            <Suspense>
              <SiteHeader />
            </Suspense>
            {children}
            <SiteFooter />
            <ChatButton />
          </Providers>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
