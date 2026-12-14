import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "../../app/components/PageHeader";
import { documentUrl } from "@/lib/supabase";
import ExteriorModificationForm from "./ExteriorModificationForm";

export const metadata: Metadata = {
  title: "Exterior Modification Request",
  description:
    "Ask the Spring Lake Farm Architectural Control Committee to approve an exterior change to your home.",
};

// Render on each visit so the earliest allowed start date is always today's.
export const dynamic = "force-dynamic";

export default function ExteriorModificationPage() {
  return (
    <main id="main">
      <PageHeader
        eyebrow="Home projects"
        title="Exterior Modification Request"
        intro="Submit at least 30 days before work starts. It takes about 10 minutes."
      />

      <div className="mx-auto grid max-w-290 grid-cols-[1.5fr_1fr] gap-18 px-8 py-11.5 mobile:grid-cols-1 mobile:gap-8 mobile:px-5.5 mobile:py-8.5">
        {/* Side panel: listed first so phones and screen readers get it before the form. */}
        <aside
          aria-label="About this form"
          className="col-start-2 row-start-1 mobile:col-start-1"
        >
          <div className="sticky top-6 flex flex-col gap-6">
            <section
              aria-labelledby="before-heading"
              className="rounded-sm bg-[#f0f5f3] p-6"
            >
              <h2
                id="before-heading"
                className="mb-3 font-sans text-[20px] font-semibold"
              >
                Before you start
              </h2>
              <ul className="mb-0 pl-5 [&_li]:mb-1.5">
                <li>A description of the work, materials and colors</li>
                <li>Your estimated start date, at least 30 days away</li>
                <li>
                  A drawing, survey or plat for fences, decks, sheds and
                  additions
                </li>
              </ul>
            </section>

            <section aria-labelledby="help-heading" className="text-[14px]">
              <h2
                id="help-heading"
                className="mb-2 font-sans text-[18px] font-semibold"
              >
                Need help?
              </h2>
              <p className="mb-2">
                <Link href="/architectural-control-committee">
                  What needs approval
                </Link>
              </p>
              <p className="mb-2">
                Questions?{" "}
                <a href="mailto:board@springlakefarm.org">
                  board@springlakefarm.org
                </a>
              </p>
              <p className="mb-0 text-muted">
                Prefer paper?{" "}
                <a
                  href={documentUrl("forms/exterior-modification-request.docx")}
                >
                  Download the printable form (Word)
                </a>
              </p>
            </section>
          </div>
        </aside>

        <div className="col-start-1 row-start-1 mobile:row-start-2">
          <ExteriorModificationForm />
        </div>
      </div>
    </main>
  );
}
