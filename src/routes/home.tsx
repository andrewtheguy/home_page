import { focusAreas, socialLinks } from "../data";
import type { Route } from "./+types/home";
import { SITE_URL } from "../../site.config.mjs";

const TITLE = "Andrew Chen — passionate coder, classical music lover, special food maker";
const DESCRIPTION =
  "The personal website of Andrew Chen — software developer, classical music listener, and home baker.";

export const meta: Route.MetaFunction = () => [
  { title: TITLE },
  { name: "description", content: DESCRIPTION },
  { property: "og:title", content: TITLE },
  { property: "og:description", content: DESCRIPTION },
  { property: "og:url", content: `${SITE_URL}/` },
  { name: "twitter:title", content: TITLE },
  { name: "twitter:description", content: DESCRIPTION },
  { tagName: "link", rel: "canonical", href: `${SITE_URL}/` },
];

export default function Home() {
  return (
    <div className="home-container">
      <section className="hero">
        <h1 className="hero-title">
          Hello, I am <strong>Andrew Chen</strong>!
        </h1>
        <p className="hero-tagline">
          Passionate coder, classical music lover, special food maker.
        </p>
        <div className="social-links">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="social-link"
              rel="external noreferrer"
              target="_blank"
            >
              {link.label}
            </a>
          ))}
        </div>
      </section>

      <section className="projects">
        {focusAreas.map((area) => (
          <article key={area.title} className="card">
            <div className="card-icon">
              <img src={area.icon} alt={area.alt} />
            </div>
            <h2>{area.title}</h2>
            <p>{area.description}</p>
          </article>
        ))}
      </section>

      <section className="projects-section">
        <h2 className="section-title">Things I build</h2>
        <div className="projects">
          <a
            href="https://flexaccess.dev/"
            className="card project-card"
            rel="external noreferrer"
            target="_blank"
          >
            <h2>
              flexaccess.dev <span className="project-arrow">↗</span>
            </h2>
            <p>
              Open-source tools for reaching private networks through a server with no public IP,
              open port, or port forwarding. Home of ezvpn, a VPN for whole subnets, and
              flextunnel, a rootless tunnel for TCP services, on Linux, macOS, Windows, iOS, and
              Android.
            </p>
          </a>
          <a
            href="https://zdesk.dev/"
            className="card project-card"
            rel="external noreferrer"
            target="_blank"
          >
            <h2>
              zdesk.dev <span className="project-arrow">↗</span>
            </h2>
            <p>
              Access your Windows, Mac, and Linux desktops from a browser on a computer, phone, or
              tablet. zDesk is an open-source, self-hosted gateway that needs no browser extension
              or separate client. Linux wlroots desktops connect through wlshare.
            </p>
          </a>
        </div>
      </section>
    </div>
  );
}
