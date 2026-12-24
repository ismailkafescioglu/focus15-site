import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const DESCRIPTION =
  "Focus15's mission, origin story, and the founders behind 4W1N, Stratups, and Growth Match.";

export const metadata: Metadata = {
  title: "About",
  description: DESCRIPTION,
  alternates: { canonical: "/about" },
  openGraph: { title: "About Focus15", description: DESCRIPTION, url: "/about" },
  twitter: { title: "About Focus15", description: DESCRIPTION },
};

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="currentColor"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <path d="M20.45 20.45h-3.56v-5.58c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.68H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13zM7.11 20.45H3.56V9h3.55v11.45z" />
    </svg>
  );
}

// Headlines are the same ones the home page uses for each platform.
const PLATFORMS = [
  { name: "Growth Match", line: "Grow faster with the right connections.", url: "https://growth-match.com", color: "#0e7c5f" },
  { name: "Stratups", line: "Strategy, your way.", url: "https://stratups.com", color: "#2563eb" },
  { name: "4W1N", line: "Turn your idea into a business.", url: "https://4win.co.uk", color: "#c8102e" },
];

export default function About() {
  return (
    <main>
      <section style={{ padding: "72px 24px 64px" }}>
        <div className="container" style={{ maxWidth: 760, display: "grid", gap: 20 }}>
          <h1 style={{ fontSize: "1.15rem", letterSpacing: 0, color: "var(--red)", fontFamily: "inherit" }}>
            About Focus15: our mission
          </h1>
          <p
            style={{
              fontFamily: "var(--font-display), Georgia, serif",
              fontSize: "clamp(1.9rem, 5vw, 3rem)",
              fontWeight: 700,
              lineHeight: 1.18,
              letterSpacing: "-0.02em",
              color: "var(--navy)",
              margin: 0,
            }}
          >
            To give every founder the structure it takes to build a business
            that actually survives.
          </p>
          <p style={{ margin: 0 }}>
            We&apos;ve experienced firsthand how difficult it is to build a
            new business — and we believe there is a better approach,
            grounded in structured, data-driven methods.
          </p>
        </div>
      </section>

      <section style={{ padding: "64px 24px", background: "var(--paper-tint)" }}>
        <div className="container" style={{ maxWidth: 760, display: "grid", gap: 20 }}>
          <h2 style={{ fontSize: "1.4rem" }}>Where it started</h2>
          <p>
            Focus15 began as a consultancy, working directly, one-to-one,
            with early-stage founders. Sitting across the table from them,
            the same pattern kept showing up: it was almost never the idea
            that held a business back. It was scattered priorities, unclear
            thinking, and a lack of real structure at exactly the moment it
            mattered most.
          </p>
          <p>
            That observation, repeated often enough, became the whole point
            of Focus15: build the structured process worth putting on top of
            the idea. Over time, that same process led us to build a series
            of online platforms — 4W1N, Stratups, and Growth Match — designed
            to bring that same discipline to more founders than two people&apos;s
            calendars could ever reach alone.
          </p>
          <p>
            Today, we&apos;re working to reach as many founders as possible,
            giving them the support they deserve to succeed.
          </p>
          <div className="about-platforms">
            {PLATFORMS.map((p) => (
              <a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover-card about-platform"
                style={{ borderTopColor: p.color }}
              >
                <span style={{ fontWeight: 700, fontSize: "1.1rem", color: "var(--navy)" }}>{p.name}</span>
                <span style={{ fontSize: "0.95rem", color: "var(--ink-soft)", lineHeight: 1.5 }}>{p.line}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "64px 24px" }}>
        <div className="container" style={{ maxWidth: 760 }}>
          <h2 style={{ fontSize: "1.4rem", marginBottom: 28 }}>The people behind Focus15</h2>
          <div style={{ display: "grid", gap: 44 }}>
            <div className="about-person">
              <Image
                src="/ian-mccartney.jpg"
                alt="Ian McCartney"
                width={88}
                height={88}
                style={{
                  width: 88,
                  height: 88,
                  borderRadius: "50%",
                  objectFit: "cover",
                  flexShrink: 0,
                }}
              />
              <div className="about-name">
                <div style={{ fontWeight: 700, fontSize: "1.05rem" }}>Ian McCartney</div>
                <div style={{ fontSize: "0.8rem", color: "var(--ink-soft)", marginTop: 2 }}>
                  30+ years experience
                </div>
              </div>
              <div className="about-text">
                <p style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--navy)", lineHeight: 1.5 }}>
                  17 years at Kellogg, including more than seven as Supply Chain
                  Director for Emerging Markets, and a Board Director in Russia
                  and Turkey.
                </p>
                <p style={{ fontSize: "1rem", marginTop: 8 }}>
                  Startup ecosystems, FMCG and EdTech ventures, board-level
                  roles in global corporations. Deep experience in early-stage
                  growth, commercial strategy, and multinational supply chain.
                  Works directly with founders through Focus15&apos;s local
                  authority programmes, and is listed on Growth Match as a
                  Growth Partner, on the same terms as any other provider.
                </p>
                <a
                  href="https://www.linkedin.com/in/iansmccartney/"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: "0.9rem",
                    fontWeight: 600,
                    marginTop: 10,
                  }}
                >
                  <LinkedInIcon />
                  View on LinkedIn
                </a>
              </div>
            </div>
            <div className="about-person">
              <Image
                src="/ismail-kafescioglu.jpg"
                alt="Ismail Kafescioglu"
                width={88}
                height={88}
                style={{
                  width: 88,
                  height: 88,
                  borderRadius: "50%",
                  objectFit: "cover",
                  flexShrink: 0,
                }}
              />
              <div className="about-name">
                <div style={{ fontWeight: 700, fontSize: "1.05rem" }}>
                  Ismail Kafescioglu
                </div>
                <div style={{ fontSize: "0.8rem", color: "var(--ink-soft)", marginTop: 2 }}>
                  30+ years experience
                </div>
              </div>
              <div className="about-text">
                <p style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--navy)", lineHeight: 1.5 }}>
                  17 years at Kellogg, rising to Commercial Strategy Director for
                  Snacks across Europe, the Middle East and Africa.
                </p>
                <p style={{ fontSize: "1rem", marginTop: 8 }}>
                  Strategy leadership at top-tier multinational consumer goods
                  firms, including taking a concept to a multi-million-pound
                  business in five years — building its commercial and
                  manufacturing infrastructure from the ground up. Also engages
                  directly with founders through Focus15&apos;s local authority
                  programmes, and appears on Growth Match as a Growth Partner,
                  listed on the same footing as any other provider.
                </p>
                <a
                  href="https://www.linkedin.com/in/kafescioglu/"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: "0.9rem",
                    fontWeight: 600,
                    marginTop: 10,
                  }}
                >
                  <LinkedInIcon />
                  View on LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: "64px 24px 80px", background: "var(--blue-tint)", textAlign: "center" }}>
        <div className="container" style={{ maxWidth: 760 }}>
          <h2 style={{ fontSize: "clamp(1.6rem, 4vw, 2.2rem)", marginBottom: 24 }}>Let&apos;s build your business</h2>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12 }}>
            <Link href="/contact" className="about-cta" style={{ background: "var(--navy)", color: "var(--paper)" }}>
              Talk to us
            </Link>
            <Link href="/#4w1n" className="about-cta" style={{ background: "var(--paper)", color: "var(--navy)" }}>
              See our platforms
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        .about-platforms { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; margin-top: 12px; }
        .about-platform { display: grid; gap: 6px; align-content: start; background: #ffffff; border: 1px solid var(--border); border-top-width: 4px; border-radius: 12px; padding: 1.2rem 1.1rem; }
        .about-platform:hover { text-decoration: none; }
        .about-person { display: grid; grid-template-columns: 88px minmax(0, 1fr); column-gap: 20px; row-gap: 10px; }
        .about-person > img { grid-row: span 2; }
        .about-cta { font-weight: 700; padding: 15px 34px; border: 2px solid var(--navy); border-radius: 6px; transition: transform 0.18s ease, box-shadow 0.18s ease; }
        .about-cta:hover { text-decoration: none; transform: translateY(-2px); box-shadow: 0 10px 24px rgba(27, 42, 107, 0.3); }
        @media (max-width: 620px) {
          .about-platforms { grid-template-columns: minmax(0, 1fr); }
          .about-person > img { grid-row: auto; }
          .about-name { align-self: center; }
          .about-text { grid-column: 1 / -1; }
        }
      `}</style>
    </main>
  );
}
