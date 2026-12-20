import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import SiteStickyMobileCTA from "@/components/landing/SiteStickyMobileCTA";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      {children}
      <Footer />
      <SiteStickyMobileCTA />
    </div>
  );
}
