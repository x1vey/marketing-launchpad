const FooterSection = () => {
  return (
    <footer className="bg-forest">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 py-16 md:py-24">
        <div className="grid sm:grid-cols-4 gap-12 md:gap-16">
          {/* Brand */}
          <div className="sm:col-span-2">
            <p className="font-display text-2xl text-cream" style={{ letterSpacing: "-0.02em" }}>
              YesMan<span className="text-golden">,</span>
            </p>
            <p className="mt-4 text-cream/35 text-sm leading-relaxed font-light max-w-xs">
              Industry-leading copywriter, award-winning marketer and founder of YesMan.
              Crowned 2022 Marketer of the Year.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4 mt-6">
              {["YT", "IG", "LI"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-9 h-9 border border-cream/15 flex items-center justify-center text-cream/30 hover:text-golden hover:border-golden transition-all duration-300"
                >
                  <span className="text-[9px] font-semibold tracking-wider" style={{ fontFamily: "'DM Sans', sans-serif" }}>{s}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-3.5">
            <p className="label-upper text-cream/25 mb-2">Navigate</p>
            {["About", "Programs", "Freebies", "Hire", "Blog"].map((link) => (
              <a key={link} href="#" className="text-sm text-cream/40 hover:text-cream transition-colors font-light">
                {link}
              </a>
            ))}
          </div>

          {/* Social */}
          <div className="flex flex-col gap-3.5">
            <p className="label-upper text-cream/25 mb-2">Follow</p>
            {[
              { name: "YouTube", count: "375k" },
              { name: "Instagram", count: "208k" },
              { name: "LinkedIn", count: "113k" },
            ].map((s) => (
              <a key={s.name} href="#" className="text-sm text-cream/40 hover:text-cream transition-colors flex items-center gap-3 font-light">
                {s.name}
                <span className="label-upper text-cream/20" style={{ fontSize: "9px" }}>{s.count}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-cream/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-cream/20 text-xs">© YesMan {new Date().getFullYear()}. All rights reserved.</p>
          <div className="flex gap-8">
            {["Privacy", "Terms", "Contact"].map((link) => (
              <a key={link} href="#" className="text-cream/20 hover:text-cream/50 transition-colors text-xs">
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
