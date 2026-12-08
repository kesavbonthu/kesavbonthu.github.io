import { ArrowDownRight, Download } from "lucide-react";
import { profile } from "@/data/profile";
import { assetPath } from "@/lib/asset-path";
import RotatingRole from "./RotatingRole";

export default function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-content">
          <div className="portfolio-container hero-main">
            <div className="hero-identity">
              <div className="hero-nameplate">
                <h1 className="hero-name">{profile.name}</h1>
                <p className="hero-role">{profile.title}</p>
              </div>
              <RotatingRole />
            </div>
            <div className="hero-headshot">
              <img
                width={360}
                height={420}
                fetchPriority="high"
                src={assetPath("/kesav-headshot.jpeg")}
                alt="Portrait of Kesav Bonthu"
                className="h-full w-full object-cover object-[center_20%]"
              />
            </div>
          </div>

          <div className="portfolio-container hero-details">
            <div className="hero-copy">
              <p>{profile.summary}</p>
            </div>

            <div className="hero-actions">
              <a href="#projects" className="hero-action hero-action-primary">Explore my work <ArrowDownRight size={17} aria-hidden="true" /></a>
              <a
                href={assetPath("/Kesav-Bonthu-Resume.pdf")}
                className="hero-action hero-action-secondary"
                download="Kesav-Bonthu-Resume.pdf"
              >
                Download résumé <Download size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
      </div>
    </section>
  );
}
