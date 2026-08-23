import React from "react";
import { Composition } from "remotion";
import registryJson from "./registry.json";
import { COMPONENT_MAP } from "./components";
import type { TemplateMeta } from "./lib/types";

export const TEMPLATE_REGISTRY = registryJson as TemplateMeta[];

export const RemotionRoot: React.FC = () => (
  <>
    {TEMPLATE_REGISTRY.map((t) => {
      const Comp = COMPONENT_MAP[t.id];
      if (!Comp) throw new Error(`No component registered for template id: ${t.id}`);
      return (
        <Composition
          key={t.id}
          id={t.id}
          component={Comp}
          durationInFrames={t.durationInFrames}
          fps={t.fps}
          width={t.width}
          height={t.height}
          defaultProps={(t as { defaultProps?: Record<string, unknown> }).defaultProps ?? {}}
        />
      );
    })}
  </>
);
