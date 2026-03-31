const socialStats = [
  { platform: "YouTube", count: "375k subscribers", url: "#" },
  { platform: "Instagram", count: "208k followers", url: "#" },
  { platform: "LinkedIn", count: "113k subscribers", url: "#" },
];

const FooterSection = () => {
  return (
    <footer className="bg-surface-dark border-t border-surface-dark-foreground/10">
      {/* Founder strip */}
      <div className="py-10 sm:py-12 border-b border-surface-dark-foreground/10">
        <div className="container max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-6 sm:gap-8 text-center sm:text-left">
          <div>
            <p className="font-script text-xl sm:text-2xl text-secondary">Founded by</p>
            <p className="font-display text-xl sm:text-2xl uppercase text-surface-dark-foreground">
              John Doe
            </p>
          </div>
          <p className="text-surface-dark-foreground/60 font-body text-xs sm:text-sm max-w-md sm:text-right leading-relaxed">
            Industry-leading copywriter, award-winning marketer and founder of
            the YesMan. Crowned 2022 Marketer of the Year.
          </p>
        </div>
      </div>

      {/* Social stats */}
      <div className="py-6 sm:py-8 border-b border-surface-dark-foreground/10">
        <div className="container max-w-6xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-center gap-6 sm:gap-8">
          {socialStats.map((s) => (
            <a
              key={s.platform}
              href={s.url}
              className="group text-center hover:-translate-y-0.5 transition-transform duration-200"
            >
              <p className="font-display text-xs sm:text-sm uppercase text-surface-dark-foreground/60 group-hover:text-primary transition-colors tracking-wider">
                {s.platform}
              </p>
              <p className="font-body text-xs text-surface-dark-foreground/40 mt-1">
                {s.count}
              </p>
            </a>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="py-6 sm:py-8">
        <div className="container max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6">
            <div className="font-display text-lg sm:text-xl uppercase text-surface-dark-foreground tracking-tight">
              Yes<span className="text-primary">Man</span>
            </div>

            <div className="flex items-center gap-4 sm:gap-6">
              {["Privacy", "Terms", "Contact"].map((link) => (
                <a
                  key={link}
                  href="#"
                  className="text-surface-dark-foreground/60 hover:text-primary font-body text-xs sm:text-sm transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>

            <p className="text-surface-dark-foreground/40 font-body text-xs sm:text-sm">
              © YesMan
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
