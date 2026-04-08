import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AccessibilityWidget from "@/components/AccessibilityWidget";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => (
  <div className="min-h-screen">
    <Header />
    <main>{children}</main>
    <Footer />
    <AccessibilityWidget />
  </div>
);

export default Layout;
