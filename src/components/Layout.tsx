import { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";
import FloatingWidget from "./FloatingWidget";
import ExitIntentPopup from "./ExitIntentPopup";

const Layout = ({ children }: { children: ReactNode }) => (
  <div className="min-h-screen flex flex-col">
    <Header />
    <main className="flex-1 pt-[88px]">{children}</main>
    <Footer />
    <FloatingWidget />
    <ExitIntentPopup />
  </div>
);

export default Layout;
