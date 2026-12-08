import { Download, Mail, Phone } from "lucide-react";
import Image from "next/image";
import { assetPath } from "@/lib/asset-path";
import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="resume-footer">
      <section id="education" className="portfolio-container">
        <h2 className="section-heading">Education</h2>
        <div className="education-grid">
          <article>
            <Image className="education-logo" src={assetPath("/uw-logo.png")} width={56} height={56} alt="" />
            <div>
              <h3>Foster School of Business, University of Washington</h3>
              <p>MBA · Dean’s Merit Scholar</p>
              <p>August 2024 – June 2026 · Washington</p>
            </div>
          </article>
          <article>
            <Image className="education-logo" src={assetPath("/iitm-logo.png")} width={56} height={56} alt="" />
            <div>
              <h3>Indian Institute of Technology Madras</h3>
              <p>BTech in Mechanical Engineering · Minor in Operations Research</p>
              <p>June 2014 – May 2018 · India</p>
            </div>
          </article>
        </div>
      </section>
      <section id="contact" className="portfolio-container contact-section">
        <h2 className="section-heading">Contact</h2>
        <div className="contact-links">
          <a className="contact-icon" href={`mailto:${profile.email}`} aria-label="Email Kesav" title="Email">
            <Mail size={19} aria-hidden="true" />
          </a>
          <a className="contact-icon" href={profile.phone.href} aria-label={`Call ${profile.phone.label}`} title="Call">
            <Phone size={19} aria-hidden="true" />
          </a>
          <a className="contact-icon" href={profile.linkedin} aria-label="LinkedIn" title="LinkedIn">
            <span className="linkedin-mark" aria-hidden="true">in</span>
          </a>
          <a href={assetPath("/Kesav-Bonthu-Resume.pdf")} download="Kesav-Bonthu-Resume.pdf">
            Download résumé <Download size={16} aria-hidden="true" />
          </a>
        </div>
      </section>
    </footer>
  );
}
