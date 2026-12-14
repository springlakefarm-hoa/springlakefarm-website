import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "../components/PageHeader";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact the board",
  description: "Send a message to the Spring Lake Farm HOA Board of Directors.",
};

export default function ContactPage() {
  return (
    <main id="main">
      <PageHeader
        eyebrow="Get in touch"
        title="Contact the board"
        intro="Questions, concerns or ideas for the neighborhood. A board member will reply by email."
      />

      <div className="mx-auto grid max-w-290 grid-cols-[1.5fr_1fr] gap-18 px-8 py-11.5 mobile:grid-cols-1 mobile:gap-8 mobile:px-5.5 mobile:py-8.5">
        {/* Listed first so phones and screen readers reach the emergency note before the form. */}

        <aside
          aria-label="Other ways to reach us"
          className="col-start-2 row-start-1 flex flex-col gap-6 mobile:col-start-1"
        >
          <section
            aria-labelledby="urgent-heading"
            className="rounded-sm border-2 border-[#b42318] p-6"
          >
            <h2
              id="urgent-heading"
              className="mb-2 font-sans text-[20px] font-semibold"
            >
              Something urgent?
            </h2>
            <p className="mb-2">
              The board can&apos;t respond to emergencies. For an emergency,
              call <a href="tel:911">911</a>.
            </p>
            <p className="mb-0">
              For suspicious activity or unlicensed vehicles, call the Stafford
              Sheriff&apos;s non-emergency line at{" "}
              <a href="tel:+15406584400">(540) 658-4400</a>.
            </p>
          </section>

          <section aria-labelledby="other-heading" className="text-[14px]">
            <h2
              id="other-heading"
              className="mb-2 font-sans text-[18px] font-semibold"
            >
              Other ways to reach us
            </h2>
            <p className="mb-2">
              Email{" "}
              <a href="mailto:board@springlakefarm.org">
                board@springlakefarm.org
              </a>
            </p>
            <address className="mb-4 not-italic">
              Spring Lake Farm HOA
              <br />
              PO Box 368, Stafford, VA 22463
            </address>
            <p className="mb-0">
              Many questions are answered in the <Link href="/faq">FAQ</Link>.
            </p>
          </section>
        </aside>

        <div className="col-start-1 row-start-1 mobile:row-start-2">
          <ContactForm />
        </div>
      </div>
    </main>
  );
}
