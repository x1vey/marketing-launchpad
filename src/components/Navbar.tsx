import { Menu, X, Search, User, ShoppingBag } from "lucide-react";
import { useState, useEffect } from "react";

const navLinks = ["About", "Programs", "Freebies", "Hire", "Love", "Blog"];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => { if (window.innerWidth >= 1024) setOpen(false); };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      {/* Announcement Banner */}
      <div className="bg-forest text-cream text-center py-2 px-4 z-[60] relative">
        <p className="label-upper text-cream/80" style={{ fontSize: "9px", letterSpacing: "0.2em" }}>
          No.1 Marketing & Copywriting Community — Join 10,000+ Members Worldwide
        </p>
      </div>

      <nav className={`sticky top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-forest shadow-lg"
          : "bg-forest"
      }`}>
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 flex items-center justify-between h-16">
          {/* Logo */}
          <a
            href="/"
            className="font-display text-xl text-cream tracking-tight"
            style={{ letterSpacing: "-0.02em" }}
          >
            YesMan<span className="text-golden">,</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(" ", "-")}`}
                className="label-upper text-cream/60 hover:text-cream transition-colors duration-300"
                style={{ fontSize: "10px" }}
              >
                {link}
              </a>
            ))}
          </div>

          {/* Utility Icons */}
          <div className="hidden lg:flex items-center gap-5">
            <button className="text-cream/50 hover:text-cream transition-colors" aria-label="Search">
              <Search className="w-[18px] h-[18px]" />
            </button>
            <button className="text-cream/50 hover:text-cream transition-colors" aria-label="Account">
              <User className="w-[18px] h-[18px]" />
            </button>
            <button className="text-cream/50 hover:text-cream transition-colors relative" aria-label="Cart">
              <ShoppingBag className="w-[18px] h-[18px]" />
              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-golden rounded-full flex items-center justify-center">
                <span className="text-[8px] font-bold text-forest">0</span>
              </span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden text-cream p-1"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        <div className={`lg:hidden bg-forest border-t border-cream/10 overflow-hidden transition-all duration-400 ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}>
          <div className="px-6 sm:px-10 py-6 flex flex-col gap-5">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(" ", "-")}`}
                onClick={() => setOpen(false)}
                className="label-upper text-cream/50 hover:text-cream transition-colors"
                style={{ fontSize: "11px" }}
              >
                {link}
              </a>
            ))}
            <div className="flex items-center gap-5 pt-3 border-t border-cream/10">
              <Search className="w-4 h-4 text-cream/40" />
              <User className="w-4 h-4 text-cream/40" />
              <ShoppingBag className="w-4 h-4 text-cream/40" />
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
