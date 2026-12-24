import { profile } from "@/data/profile";
import { assetPath } from "@/lib/asset-path";
import ProfileTerminal from "./ProfileTerminal";

const credentials = [
  profile.title,
  "AI & Enterprise Platforms",
  "MBA, UW Foster",
  "Ex-Citi",
  "Bachelors, IITM",
];

export default function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <div className="portfolio-container hero-main">
          <div className="hero-identity">
            <h1 className="hero-name">{profile.name}</h1>
            <ul className="hero-credentials" aria-label="Professional credentials" role="list">
              {credentials.map((credential) => (
                <li key={credential}>{credential}</li>
              ))}
            </ul>
            <ProfileTerminal />
          </div>
          <div className="hero-headshot">
            <img
              width={1216}
              height={1294}
              fetchPriority="high"
              src={assetPath("/kesav-headshot.jpeg")}
              alt="Portrait of Kesav Bonthu"
              className="h-full w-full object-cover object-[center_20%]"
            />
          </div>
        </div>

        <div className="portfolio-container hero-summary">
          <p className="hero-summary-label">TL;DR</p>
          <p>{profile.summary}</p>
        </div>
      </div>
    </section>
  );
}
