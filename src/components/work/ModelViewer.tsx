"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { Box } from "lucide-react";
import type { ProjectModelKind } from "@/content/site";
import { ProjectSchematic } from "./ProjectSchematic";

const ModelScene = dynamic(() => import("./ModelScene"), {
  ssr: false,
  loading: () => null,
});

export function ModelViewer({
  kind,
  title,
}: {
  kind: ProjectModelKind;
  index?: string;
  title: string;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <figure className="relative my-10 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border-subtle bg-dark-surface">
      {loaded ? (
        <ErrorBoundary
          fallback={
            <div className="relative h-full w-full">
              <ProjectSchematic kind={kind} title={title} />
              <p
                role="alert"
                className="absolute bottom-4 left-4 rounded-full bg-foreground px-4 py-2 text-xs font-medium text-background"
              >
                3D viewer unavailable — showing diagram instead.
              </p>
            </div>
          }
        >
          <ModelScene kind={kind} />
        </ErrorBoundary>
      ) : (
        <button
          type="button"
          onClick={() => setLoaded(true)}
          className="photo-frame group relative block h-full w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-accent"
        >
          <ProjectSchematic kind={kind} title={title} />
          <span className="btn-primary absolute bottom-5 left-5">
            <Box className="h-4 w-4" aria-hidden="true" />
            Inspect 3D model
          </span>
        </button>
      )}
      <figcaption className="sr-only">Interactive 3D model for {title}</figcaption>
    </figure>
  );
}
