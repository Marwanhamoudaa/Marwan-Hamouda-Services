// components/templates/ContactFooterSection.tsx — Server Component
import { ContactLeft } from "@/components/molecules/ContactLeft";
import { ContactForm } from "@/components/molecules/ContactForm";
import { SiteFooter } from "@/components/molecules/SiteFooter";
import { CONTACT_STYLES } from "@/lib/contact.styles";
import type { ContactConfig } from "@/lib/contact.config";

export function ContactFooterSection({ config }: { config: ContactConfig }) {
  return (
    <>
      <style>{CONTACT_STYLES}</style>

      <section
        id="contact"
        className="contact"
        aria-label="Contact Marwan Hamouda"
      >
        <div className="contact-glow" aria-hidden="true" />

        <div className="contact-inner">
          <div className="contact-grid">
            <ContactLeft
              sectionLabel={config.sectionLabel}
              heading={config.heading}
              headingAccent={config.headingAccent}
              intro={config.intro}
              channels={config.channels}
            />
            <ContactForm form={config.form} />
          </div>
        </div>
      </section>

      <SiteFooter footer={config.footer} />
    </>
  );
}
