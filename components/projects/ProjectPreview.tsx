import Image from "next/image";
import type { ProjectPreviewImage } from "@/data/projects";
import { assetPath } from "@/lib/asset-path";

export default function ProjectPreview({ image }: { image: ProjectPreviewImage }) {
  return (
    <figure className="project-preview">
      <Image
        src={assetPath(image.src)}
        alt={image.alt}
        width={image.width}
        height={image.height}
      />
    </figure>
  );
}
