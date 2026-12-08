"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./Footer.module.css";

export default function CampusPhoto({ src, alt, width, height }: {
  src: string;
  alt: string;
  width: number;
  height: number;
}) {
  const [color, setColor] = useState(false);

  return (
    <button
      className={styles.photo}
      type="button"
      aria-label={`Show ${alt} in color`}
      aria-pressed={color}
      onClick={() => setColor(!color)}
    >
      <Image src={src} alt={alt} width={width} height={height} />
    </button>
  );
}
