import type { Metadata } from "next";
import { CartProvider } from "@/components/cart-state";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { RouteTransitionProvider } from "@/components/route-transition";
import { themeBootScript } from "@/lib/theme";
import "./globals.css";
import "./storefront-theme.css";

export const metadata: Metadata = {
  title: { default: "Vishnu Mangoes | A taste of summer", template: "%s | Vishnu Mangoes" },
  description: "Shop Indian mango varieties and fruit from Vishnu Mangoes. Browse retail and wholesale packs and enquire on WhatsApp.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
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
