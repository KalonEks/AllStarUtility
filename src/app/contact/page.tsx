import type { Metadata } from "next";
import { ConsultationForm } from "@/components/forms/consultation-form";
import { InfoHero } from "@/components/info-hero";
import { FadeIn } from "@/components/motion";
import { business } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Request a free All-Star Utilities consultation for sewer, water, excavation, or pipe lining work.",
};

export default function ContactPage() {
  return (
    <>
      <InfoHero
        align="center"
        showDivider={false}
        className="contact-page-hero"
        eyebrow="Schedule your free consultation"
        title="Tell us about the issue at the property"
        description={
          <>
            Use the form for project planning, quotes, and non-immediate requests. For active emergencies, call the
            emergency number.{" "}
            <a
              className="font-bold text-[var(--brand)] no-underline transition hover:text-[var(--brand-soft)]"
              href={`tel:${business.emergencyPhoneHref}`}
            >
              {business.emergencyPhone}
            </a>
          </>
        }
      />
      <section className="section-flow contact-page-form">
        <div className="container-page mx-auto max-w-3xl">
          <FadeIn>
            <div className="mb-6 text-center text-sm leading-6 text-white/78">
              <p>{business.primaryAddress}</p>
              <p>
                <a className="font-bold text-white no-underline" href={`tel:${business.phoneHref}`}>
                  {business.phone}
                </a>
                {" · "}
                Fax: {business.fax}
              </p>
              <p>{business.hours.summary}</p>
            </div>
            <ConsultationForm />
          </FadeIn>
        </div>
      </section>
    </>
  );
}
