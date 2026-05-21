// components/templates/ProcessSection.tsx — Server Component shell
import { ProcessHeader } from "@/components/molecules/ProcessHeader";
import { ProcessTimeline } from "@/components/organisms/ProcessTimeline";
import { PROCESS_STYLES } from "@/lib/process.styles";
import type { ProcessConfig } from "@/lib/process.config";

export function ProcessSection({ config }: { config: ProcessConfig }) {
  return (
    <>
      <style>{PROCESS_STYLES}</style>

      <section
        id="process"
        className="process"
        aria-label="How we work"
      >
        <div className="process-glow" aria-hidden="true" />

        <div className="process-inner">
          <ProcessHeader
            sectionLabel={config.sectionLabel}
            heading={config.heading}
            headingAccent={config.headingAccent}
            subheading={config.subheading}
          />
          <ProcessTimeline steps={config.steps} />
        </div>
      </section>
    </>
  );
}
