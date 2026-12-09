import { ArrowUp, ArrowUpRight, Download, Phone } from "lucide-react";
import Image from "next/image";
import { assetPath } from "@/lib/asset-path";
import { profile } from "@/data/profile";
import CampusPhoto from "./CampusPhoto";
import PageVisits from "./PageVisits";
import styles from "./Footer.module.css";

const education = [
  {
    id: "uw",
    school: "University of Washington — Foster School of Business",
    degree: "Master of Business Administration",
    distinction: "Dean’s Merit Scholar",
    dates: "August 2024 – June 2026",
    location: "Seattle, Washington",
    logo: "/uw-logo.png",
    photo: "/education/paccar-hall.webp",
    photoName: "PACCAR Hall",
    photoHeight: 812,
    author: "Sonic3KMaster",
    photoSource: "https://commons.wikimedia.org/wiki/File:Paccar_Hall.jpg",
  },
  {
    id: "iitm",
    school: "Indian Institute of Technology Madras",
    degree: "B.Tech in Mechanical Engineering",
    distinction: "Minor in Operations Research",
    dates: "June 2014 – May 2018",
    location: "Chennai, India",
    logo: "/iitm-logo.png",
    photo: "/education/gajendra-circle.webp",
    photoName: "Gajendra Circle",
    photoHeight: 1080,
    author: "Sabari Girisan M",
    photoSource: "https://commons.wikimedia.org/wiki/File:Gajendra_Circle,_IIT..jpg",
  },
];

export default function Footer() {
  return (
    <footer className={`resume-footer ${styles.footer}`}>
      <div className={`portfolio-container closing-content ${styles.container}`}>
        <div className={styles.split}>
          <section id="education" aria-labelledby="education-heading">
            <h2 id="education-heading" className={styles.educationHeading}>Academic Foundations</h2>
            <div className={styles.entries}>
              {education.map((entry) => (
                <article className={styles.entry} data-school={entry.id} key={entry.id}>
                  <CampusPhoto src={assetPath(entry.photo)} alt={entry.photoName} width={1440} height={entry.photoHeight} />
                  <div className={styles.academicDetails}>
                    <Image className={styles.logo} src={assetPath(entry.logo)} width={44} height={44} alt="" />
                    <div>
                      <h3>{entry.school}</h3>
                      <p>{entry.degree} <span aria-hidden="true">·</span> {entry.distinction}</p>
                      <p className={styles.meta}>{entry.dates} <span aria-hidden="true">·</span> {entry.location}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
          <section id="contact" className={styles.contact} aria-labelledby="contact-heading">
            <p className={styles.availability}>Open to new opportunities</p>
            <h2 id="contact-heading" className={styles.headline}>
              <span>Let&apos;s build</span>{" "}
              <span>something meaningful.</span>
            </h2>
            <p className={styles.supporting}>Great products begin with great conversations.</p>
            <div className={styles.actions}>
              <a className={`hero-action hero-action-primary ${styles.cta}`} href={`mailto:${profile.email}`}>
                Get in touch <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <div className={styles.socials}>
                <a href={profile.linkedin} aria-label="LinkedIn">
                  <span className={styles.linkedin} aria-hidden="true">in</span>
                </a>
                <a href={profile.github} aria-label="GitHub">
                  <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                    <path d="M6.766 11.328c-2.063-.25-3.516-1.734-3.516-3.656 0-.781.281-1.625.75-2.188-.203-.515-.172-1.609.063-2.062.625-.078 1.468.25 1.968.703.594-.187 1.219-.281 1.985-.281.765 0 1.39.094 1.953.265.484-.437 1.344-.765 1.969-.687.218.422.25 1.515.046 2.047.5.593.766 1.39.766 2.203 0 1.922-1.453 3.375-3.547 3.64.531.344.89 1.094.89 1.954v1.625c0 .468.391.734.86.547C13.781 14.359 16 11.53 16 8.03 16 3.61 12.406 0 7.984 0 3.563 0 0 3.61 0 8.031a7.88 7.88 0 0 0 5.172 7.422c.422.156.828-.125.828-.547v-1.25c-.219.094-.5.156-.75.156-1.031 0-1.64-.562-2.078-1.609-.172-.422-.36-.672-.719-.719-.187-.015-.25-.093-.25-.187 0-.188.313-.328.625-.328.453 0 .844.281 1.25.86.313.452.64.655 1.031.655s.641-.14 1-.5c.266-.265.47-.5.657-.656" />
                  </svg>
                </a>
                <a href={profile.phone.href} aria-label={`Call ${profile.phone.label}`}><Phone size={18} aria-hidden="true" /></a>
              </div>
            </div>
            <a className={styles.textLink} href={assetPath("/Kesav-Bonthu-Resume.pdf")} download="Kesav-Bonthu-Resume.pdf">
              <span>Download résumé</span> <Download size={15} aria-hidden="true" />
            </a>
          </section>
        </div>
        <div className={styles.end}>
          <div className={styles.copyright}>
            <span>© 2026 {profile.name}</span>
            <details className={styles.credits}>
              <summary>Photo credits</summary>
              <div>
                {education.map((entry) => (
                  <p key={entry.id}><a href={entry.photoSource}>{entry.photoName}</a> by {entry.author}</p>
                ))}
                <p>Displayed with cropping and color treatments. <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a></p>
              </div>
            </details>
          </div>
          <PageVisits />
          <div className={styles.location}>
            <span>{profile.location}</span>
            <span aria-hidden="true">·</span>
            <a className={styles.textLink} href="#"><span>Back to top</span> <ArrowUp size={14} aria-hidden="true" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
