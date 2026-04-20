import { Instagram, Linkedin, MapPin, PhoneCall } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { company } from "@/lib/constants";

export const metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Connect with Pearl Imperial for sourcing and trade enquiries."
        description="Reach out for procurement, import-export, or product-specific requirements across nuts, dry fruits, spices, rice, and coffee."
      />

      <section className="section-space bg-white">
        <div className="section-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="space-y-8">
              <SectionHeading
                eyebrow="Head Office"
                title="Let’s discuss your requirement."
                description="Contact Pearl Imperial directly by phone, LinkedIn, or Instagram, or send an enquiry through the form."
              />

              <article className="site-card p-8">
                <p className="flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-charcoal/50">
                  <MapPin size={15} className="text-royal-blue" /> Address
                </p>
                <div className="mt-6 space-y-1 text-[18px] leading-8 text-navy">
                  {company.addressLines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </article>

              <article className="site-card p-8">
                <p className="text-xs uppercase tracking-[0.22em] text-charcoal/50">
                  Phone
                </p>
                <div className="mt-6 flex flex-col gap-4">
                  {company.displayPhones.map((phone, index) => (
                    <a
                      key={phone}
                      href={`tel:${company.phones[index]}`}
                      className="flex items-center gap-3 text-[18px] text-navy transition duration-150 hover:text-royal-blue"
                    >
                      <PhoneCall size={18} className="text-royal-blue" />
                      <span>{phone}</span>
                    </a>
                  ))}
                </div>
              </article>

              <div className="grid gap-4 sm:grid-cols-2">
                <a
                  href={company.linkedIn}
                  target="_blank"
                  rel="noreferrer"
                  className="site-card p-8"
                >
                  <Linkedin size={20} className="text-royal-blue" />
                  <p className="mt-6 text-xs uppercase tracking-[0.22em] text-charcoal/50">
                    LinkedIn
                  </p>
                  <p className="mt-3 text-sm leading-7 text-charcoal/72">
                    Connect with founder profile
                  </p>
                </a>
                <a
                  href={company.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="site-card p-8"
                >
                  <Instagram size={20} className="text-royal-blue" />
                  <p className="mt-6 text-xs uppercase tracking-[0.22em] text-charcoal/50">
                    Instagram
                  </p>
                  <p className="mt-3 text-sm leading-7 text-charcoal/72">
                    {company.instagramHandle}
                  </p>
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
