import Image from "next/image"
import { publicAsset } from "@/lib/public-asset"
import SiteIcon, { type SiteIconName } from "./SiteIcon"

const projectIcons: Partial<Record<string, SiteIconName>> = {
  "acp-exam-prep": "exam",
  "browser-extensions": "browser",
  "mei-admin": "grid",
  "mei-ai-assistant": "spark",
  "mei-clear": "video",
  "mei-id-photo-tool": "photo",
  "mei-tools": "grid",
  "mei-ui-system": "layers",
  "react-chat": "chat",
}

export default function ProjectVisual({ slug, image, title }: { slug: string; image?: string; title?: string }) {
  const preview = image ?? (slug === "mei-ui-system" ? "/projects/design-system/preview.svg" : undefined)

  return (
    <div className="portfolio-project-visual" data-project={slug} data-illustration={preview ? undefined : ""}>
      {preview && (
        <Image src={publicAsset(preview)} alt={title ?? ""} width={3024} height={1670} sizes={title ? "(max-width: 46rem) 90vw, 600px" : "(max-width: 39rem) 90vw, (max-width: 63rem) 44vw, 360px"} />
      )}
      <span className="portfolio-project-icon"><SiteIcon name={projectIcons[slug] ?? "code"} /></span>
    </div>
  )
}
