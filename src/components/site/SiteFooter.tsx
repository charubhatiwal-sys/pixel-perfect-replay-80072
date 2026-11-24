import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { NAV } from "./SiteHeader";

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-navy-deep text-hero-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <Logo inverted />
          <p className="mt-4 max-w-sm text-sm text-hero-foreground/70">
            Explore Colleges. Compare Universities. Choose Your Future. A B.Tech 3rd semester Prompt Engineering group project
            at JECRC University.
          </p>
          <p className="mt-4 max-w-sm text-xs text-hero-foreground/55">
            All fees, placement figures and ratings on this site are illustrative sample data. Verify everything on official
            institution websites, NAAC and NIRF.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-semibold">Explore</h3>
          <ul className="mt-4 space-y-2 text-sm text-hero-foreground/70">
            {[...NAV, { to: "/assistant", label: "AI Assistant" } as const].map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="hover:text-hero-foreground">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold">Official sources</h3>
          <ul className="mt-4 space-y-2 text-sm text-hero-foreground/70">
            <li><a className="hover:text-hero-foreground" href="https://www.nirfindia.org" target="_blank" rel="noreferrer">NIRF Rankings</a></li>
            <li><a className="hover:text-hero-foreground" href="http://www.naac.gov.in" target="_blank" rel="noreferrer">NAAC Accreditation</a></li>
            <li><a className="hover:text-hero-foreground" href="https://www.ugc.gov.in" target="_blank" rel="noreferrer">UGC</a></li>
            <li><a className="hover:text-hero-foreground" href="https://www.aicte-india.org" target="_blank" rel="noreferrer">AICTE</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-hero-foreground/10 py-5 text-center text-xs text-hero-foreground/50">
        © {new Date().getFullYear()} CampusCompare AI · Charu, Manmohan Panchal & Sahil Sharma · JECRC University
      </div>
    </footer>
  );
}
