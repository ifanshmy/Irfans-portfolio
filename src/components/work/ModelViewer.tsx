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
  index,
  title,
}: {
  kind: ProjectModelKind;
  index: string;
  title: string;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <figure className="relative my-10 aspect-[16/10] w-full overflow-hidden border border-border-subtle bg-background">
      {loaded ? (
        <ErrorBoundary
          fallback={
            <div className="relative h-full w-full">
              <ProjectSchematic kind={kind} index={index} title={title} />
              <p
                role="alert"
                className="absolute bottom-4 left-4 border border-accent bg-background px-3 py-2 font-mono text-xs text-foreground"
              >
                WebGL unavailable — showing static schematic.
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
          className="group relative block h-full w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-accent"
        >
          <ProjectSchematic kind={kind} index={index} title={title} />
          <span className="absolute bottom-5 left-5 inline-flex items-center gap-2.5 bg-accent px-4 py-2.5 font-mono text-xs font-semibold tracking-[0.14em] uppercase text-background transition-colors duration-150 group-hover:bg-accent-bright">
            <Box className="h-4 w-4" aria-hidden="true" />
            Launch Interactive 3D Model
          </span>
        </button>
      )}
      <figcaption className="sr-only">
        Interactive 3D assembly inspection model for {title}
      </figcaption>
    </figure>
  );
}
