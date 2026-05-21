import type { ProcessConfig } from "@/lib/process.config";

type Props = Pick<
  ProcessConfig,
  "sectionLabel" | "heading" | "headingAccent" | "subheading"
>;

export function ProcessHeader({
  sectionLabel,
  heading,
  headingAccent,
  subheading,
}: Props) {
  return (
    <header className="process-header">
      <div className="process-eyebrow">
        <span className="process-eyebrow-dot" aria-hidden="true" />
        {sectionLabel}
      </div>
      <h2 className="process-heading">
        {heading}{" "}
        <span className="process-heading-accent">{headingAccent}</span>
      </h2>
      <p className="process-subheading">{subheading}</p>
    </header>
  );
}
