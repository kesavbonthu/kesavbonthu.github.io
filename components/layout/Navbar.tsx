"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { MapPin, Menu, X } from "lucide-react";
import { assetPath } from "@/lib/asset-path";
import { profile } from "@/data/profile";

const navLinks = [
  { href: "#top", label: "About" },
  { href: "#projects", label: "Work" },
  { href: "#about", label: "Product Approach" },
  { href: "#experience", label: "Journey" },
  { href: "#contact", label: "Contact" },
];

function NavLocation() {
  return <span className="nav-location"><MapPin size={15} aria-hidden="true" />{profile.location}</span>;
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const pathname = usePathname();
  const sectionHref = (hash: string) => pathname === "/" ? hash : assetPath(`/${hash}`);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      const sections = navLinks.map(({ href }) => document.getElementById(href.slice(1))).filter((node): node is HTMLElement => Boolean(node));
      const current = sections.filter((node) => node.getBoundingClientRect().top <= 180).at(-1);
      setActive(current ? `#${current.id}` : "");
    };
    const onScroll = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(frame); };
  }, [pathname]);

  return (
    <header className="site-header">
      <nav className="nav-inner" aria-label="Main navigation">
        <a href={sectionHref("#top")} className="brand" onClick={() => setOpen(false)}><span className="brand-mark" aria-hidden="true">K.</span><span>Kesav Bonthu</span></a>
        <ul className="desktop-nav">
          {navLinks.map((link) => <li key={link.href}><a href={sectionHref(link.href)} aria-current={active === link.href ? "location" : undefined}>{link.label}</a></li>)}
          <li><NavLocation /></li>
        </ul>
        <div className="nav-actions">
          <button className="theme-toggle xl:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open} aria-controls="mobile-navigation">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      {open && <div id="mobile-navigation" className="mobile-nav xl:hidden">
        {navLinks.map((link) => <a key={link.href} href={sectionHref(link.href)} aria-current={active === link.href ? "location" : undefined} onClick={() => setOpen(false)}>{link.label}</a>)}
        <NavLocation />
      </div>}
    </header>
  );
}
