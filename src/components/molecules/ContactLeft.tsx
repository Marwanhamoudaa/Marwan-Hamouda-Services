import { ContactChannelIcon } from "@/components/atoms/ContactChannelIcon";
import type { ContactConfig } from "@/lib/contact.config";

type Props = Pick<
  ContactConfig,
  "sectionLabel" | "heading" | "headingAccent" | "intro" | "channels"
>;

export function ContactLeft({
  sectionLabel,
  heading,
  headingAccent,
  intro,
  channels,
}: Props) {
  return (
    <div className="contact-left">
      <div className="contact-eyebrow">
        <span className="contact-eyebrow-dot" aria-hidden="true" />
        {sectionLabel}
      </div>

      <h2 className="contact-left-heading">
        {heading}{" "}
        <span className="contact-left-heading-accent">{headingAccent}</span>
      </h2>

      <p className="contact-left-intro">{intro}</p>

      <div className="contact-channels">
        {channels.map((ch) => (
          <a
            key={ch.id}
            href={ch.href}
            className="contact-channel"
            aria-label={ch.label}
            {...(ch.external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            <span className="contact-channel-icon">
              <ContactChannelIcon id={ch.id} />
            </span>
            <span className="contact-channel-text">
              <span className="contact-channel-label">{ch.label}</span>
              {ch.hint && (
                <span className="contact-channel-hint">{ch.hint}</span>
              )}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
