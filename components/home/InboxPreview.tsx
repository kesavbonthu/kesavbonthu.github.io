import Image from "next/image";
import { assetPath } from "@/lib/asset-path";

export default function InboxPreview() {
  return (
    <figure className="inbox-preview">
      <Image
        src={assetPath("/inbox-assistant-preview.png")}
        alt="Inbox Assistant with navigation on the left, the Unified Inbox in the center, and recommended actions on the right"
        width={6836}
        height={3808}
      />
    </figure>
  );
}
