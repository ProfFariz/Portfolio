import Image from "next/image";
import type { Project } from "@/content/resume";

export const projectColors = {
  rscan: "#46e5f5",
  dashboard: "#ffca58",
  mathivity: "#ba9aff",
  trends: "#ff829e",
};

// These temporary covers use the project's accent color and a 32px pixel grid.
const artwork = {
  rscan: (
    <>
      <path d="M7 2h18v28h-3v-2h-3v2h-6v-2h-3v2H7z" fill="#eefeff" />
      <path d="M7 2h18v4H7zM7 21h18v2H7zM7 23h3v5H7zM22 23h3v5h-3z" />
      <path d="M10 8h7v2h-7zM19 8h3v2h-3zM10 12h5v2h-5zM17 12h5v2h-5zM10 18h12v2H10zM10 24h12v2H10z" fill="#10334c" />
      <path d="M1 13h2v2h26v-2h2v6h-2v-2H3v2H1z" />
      <path d="M2 15h28v1H2z" fill="white" />
    </>
  ),
  dashboard: (
    <>
      <path d="M2 3h28v2h2v19h-2v2H19v2h5v2H8v-2h5v-2H2v-2H0V5h2z" />
      <path d="M2 5h28v17H2z" fill="#201822" />
      <path d="M2 5h28v3H2zM5 16h4v4H5zM11 13h4v7h-4zM17 15h4v5h-4z" />
      <path d="M23 10h4v10h-4zM4 6h2v1H4zM8 6h2v1H8zM15 23h2v2h-2z" fill="#fff5d8" />
    </>
  ),
  mathivity: (
    <>
      <path d="M15 1h2v10h-2zM17 1h8v2h-2v1h2v2h-8z" fill="#ffe37c" />
      <path d="M10 8h12v12H10zM2 13h4v3h3v-3h4v17H2zM19 13h4v3h3v-3h4v17H19zM11 19h10v11H11z" />
      <path d="M1 19h12v2H1zM19 19h12v2H19zM10 8h12v2H10zM5 22h2v4H5zM25 22h2v4h-2z" fill="#eee7ff" />
      <path d="M13 30v-6h2v-2h2v2h2v6zM13 14h6v2h-6zM15 12h2v6h-2z" fill="#302051" />
    </>
  ),
  trends: (
    <>
      <path d="M11 2h10v2h4v3h3v4h2v10h-2v4h-3v3h-4v2H11v-2H7v-3H4v-4H2V11h2V7h3V4h4z" />
      <path d="M12 4h8v2h3v2h3v4h2v8h-2v4h-3v2h-3v2h-8v-2H9v-2H6v-4H4v-8h2V8h3V6h3z" fill="#3f1931" />
      <path d="M13 4h2v3h-2v5h-2v8h2v5h2v3h-2v-2h-2v-5H9V11h2V6h2zM17 4h2v2h2v5h2v10h-2v5h-2v2h-2v-3h2v-5h2v-8h-2V7h-2zM5 10h22v2H5zM5 21h22v2H5z" opacity=".75" />
      <path d="M1 20h5v-3h4v-3h5v2h4v2h4v-3h4v-3h4v3h-3v3h-4v3h-6v-2h-4v-2h-3v3H7v3H1z" fill="#fff4ee" />
    </>
  ),
};

export function ProjectPreview({ project, index = 0, expanded = false }: {
  project: Project;
  index?: number;
  expanded?: boolean;
}) {
  const image = project.screenshots[index];
  return (
    <div className={"project-preview " + (expanded ? "project-preview-large" : "")}>
      {image ? (
        <Image src={image.src} alt={image.alt} fill unoptimized
          className={expanded ? "object-contain" : "object-cover"} />
      ) : (
        <div className="project-placeholder" aria-hidden="true">
          <svg viewBox="0 0 32 32" fill="currentColor" shapeRendering="crispEdges">
            {artwork[project.id]}
          </svg>
        </div>
      )}
    </div>
  );
}
