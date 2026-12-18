import Image from "next/image";
import { assetPath } from "@/lib/asset-path";

const employerLogos: Record<string, { src: string; width: number; height: number }> = {
  "EndoMD Health": { src: "/endomd-logo.webp", width: 412, height: 112 },
  Citigroup: { src: "/citi-logo.jpg", width: 912, height: 588 },
};

export default function CompanyLogo({ company }: { company: string }) {
  const logo = employerLogos[company];
  return logo
    ? <Image width={logo.width} height={logo.height} src={assetPath(logo.src)} alt={company} />
    : <span className="sr-only">{company}</span>;
}
