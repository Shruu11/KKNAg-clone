import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";

export const metadata = {
  title: "K. K. Nag Private Limited | #KKraftingPolymerPossibilities",
  description:
    "Advanced polymer engineered products for critical applications: Expanded Polypropylene (EPP), Expanded Polystyrene (EPS) and Rotomould.",
  icons: {
    icon: "/icons/favicon-32.webp",
    apple: "/icons/favicon-180.webp",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        <Header />
        <main id="content">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
