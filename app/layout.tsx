import type { Metadata } from "next";
import { CartProvider } from "@/components/cart-state";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { RouteTransitionProvider } from "@/components/route-transition";
import { homeDescription, homeTitle } from "@/lib/seo";
import { site } from "@/lib/site";
import { themeBootScript } from "@/lib/theme";
import "./globals.css";
import "./storefront-theme.css";
import "./catalogue-studio.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: homeTitle, template: "%s | Vishnu Mangoes" },
  description: homeDescription,
  applicationName: site.name,
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeBootScript }} /></head>
      <body>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <CartProvider>
          <RouteTransitionProvider>
            <div className="site-frame">
              <Header />
              <main id="main-content" tabIndex={-1}>{children}</main>
              <Footer />
            </div>
          </RouteTransitionProvider>
        </CartProvider>
      </body>
    </html>
  );
}
