import React, { Suspense, lazy, useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, Menu, X, Code2 } from "lucide-react";
import { initSmoothScroll, initPageAnimations } from "./lib/animations.js";
import Loader from "./components/Loader.jsx";
import ThreeScene from "./components/ThreeScene.jsx";
import Skeleton from "./components/Skeleton.jsx";

const PortfolioContent = lazy(() => import("./components/PortfolioContent.jsx"));

export default function App() {
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1550);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (loading) return;
    const cleanScroll = initSmoothScroll();
    const cleanAnimations = initPageAnimations();
    return () => { cleanScroll?.(); cleanAnimations?.(); };
  }, [loading]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      {loading && <Loader />}
      <ThreeScene />
      <div className={`site-shell ${loading ? "is-loading" : "is-ready"}`}>
        <header className="topbar">
          <a className="brand" href="#home" onClick={closeMenu} aria-label="Syntax Heal home">
            <span className="brand-mark"><Code2 size={19} /></span>
            <span><strong>syntax<span>heal.</span></strong><small>DESIGN / DEVELOP</small></span>
          </a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
            {menuOpen ? <X /> : <Menu />}
          </button>
          <nav className={menuOpen ? "nav-links open" : "nav-links"}>
            {["Home", "About", "Services", "Work", "Process", "Contact"].map((item) =>
              <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
            )}
          </nav>
          <a className="nav-cta" href="#contact">Let's talk <ArrowUpRight size={15} /></a>
        </header>

        <main>
          <Suspense fallback={<Skeleton />}>
            <PortfolioContent />
          </Suspense>
        </main>
        <footer className="footer">
          <a className="brand footer-brand" href="#home"><span className="brand-mark"><Code2 size={17}/></span><strong>syntax<span>heal.</span></strong></a>
          <span>© {new Date().getFullYear()} Arijit. Built with intention.</span>
          <a href="#home" className="back-top">Back to top <ArrowDown size={14}/></a>
        </footer>
      </div>
    </>
  );
}
