import MobileBottomNav from "./MobileBottomNav";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";
import SmoothScroll from "./SmoothScroll";

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SmoothScroll />
      <SiteHeader />
      <main id="main" className="min-h-screen">
        {children}
      </main>
      <SiteFooter />
      <MobileBottomNav />
    </>
  );
}
