"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useId, useState, useSyncExternalStore } from "react";
import styles from "./Footer.module.css";

const site = "kesavbonthu.github.io";
const startingCount = 306;

function subscribe() {
  return () => {};
}

function getCounter() {
  return `${site}/portfolio-visits${window.location.hostname === site ? "" : "-preview"}`;
}

function CounterBadge({ counter }: { counter: string }) {
  const requestId = useId();
  const [failed, setFailed] = useState(false);
  if (failed) return <span>Page visits <span aria-label="unavailable">—</span></span>;

  // A distinct badge URL counts client-side navigation without keeping route names in the service URL.
  // The first badge request already counts as a visit.
  const badge = `https://hits.sh/${counter}.svg?label=Page%20visits&style=flat-square&labelColor=101010&color=303030&extraCount=${startingCount - 1}&request=${encodeURIComponent(requestId)}`;
  return (
    <Image
      src={badge}
      alt="Page visits counter"
      width={105}
      height={20}
      loading="eager"
      referrerPolicy="no-referrer"
      unoptimized
      onError={() => setFailed(true)}
    />
  );
}

export default function PageVisits() {
  const pathname = usePathname();
  const counter = useSyncExternalStore(subscribe, getCounter, () => null);

  return (
    <div className={styles.visits}>
      {counter ? <CounterBadge key={pathname} counter={counter} /> : <span>Page visits —</span>}
    </div>
  );
}
