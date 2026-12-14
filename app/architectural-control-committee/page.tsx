import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "../components/PageHeader";
import Prose from "../components/Prose";
import { documentUrl } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "Architectural review",
  description:
    "What exterior changes need approval from the Spring Lake Farm Architectural Control Committee, and how to apply.",
};

export default function ArchitecturalReviewPage() {
  return (
    <main id="main">
      <PageHeader
        eyebrow="Home projects"
        title="Architectural review"
        intro="Planning an exterior change? Get written approval from the Architectural Control Committee (ACC) before any work starts."
      />

      <div className="mx-auto max-w-290 px-8 py-11.5 mobile:px-5.5 mobile:py-8.5">
        <Prose>
          <h2>What needs approval</h2>
          <p>Any change to the outside of your home or lot, including:</p>
          <ul>
            <li>Siding, shutters, roofing and trim</li>
            <li>Front door or exterior colors</li>
            <li>Fences, decks, porches, sunrooms and awnings</li>
            <li>Garages, sheds and other outbuildings</li>
            <li>Changes to your lamppost</li>
          </ul>
          <p>
            <strong>This includes storm damage repairs.</strong> Even if
            you&apos;re replacing something exactly as it was, submit a request.
          </p>

          <h2>How to apply</h2>
          <ol>
            <li>
              Fill out the online request{" "}
              <strong>at least 30 days before work starts</strong>. Describe the
              work, materials, colors and location.
            </li>
            <li>
              Attach a drawing, survey or plat for fences, decks, sheds and
              additions, plus photos and any county permit.
            </li>
            <li>
              Wait for written approval before starting. The committee responds
              as quickly as it can.
            </li>
          </ol>
          <p>
            <Link
              href="/forms/exterior-modification"
              className="inline-block rounded-sm bg-green px-5 py-2.75 text-[14px] font-semibold text-white no-underline hover:underline"
            >
              Start an Exterior Modification Request
            </Link>
          </p>
          <p className="text-[14px] text-muted">
            Prefer paper? Download the{" "}
            <a href={documentUrl("forms/exterior-modification-request.docx")}>
              printable form (Word)
            </a>{" "}
            and email it to{" "}
            <a href="mailto:board@springlakefarm.org">
              board@springlakefarm.org
            </a>
            .
          </p>

          <h2>How requests are reviewed</h2>
          <p>
            The committee aims to keep the neighborhood consistent with what
            drew residents here. New colors and styles for roofs, siding, doors
            and shutters should generally match your home now, or match what
            already exists on other homes in Spring Lake Farm.
          </p>
          <p>
            <strong>Fences:</strong> wood, brick or approved composite (faux
            wood) only, no chain link. Natural, stained, wood-tone or white
            painted wood, or red brick, up to about 6 feet high.
          </p>

          <h2>Why it matters when you sell</h2>
          <p>
            When you sell your home, the HOA has to certify that it complies
            with the covenants before closing. Approved projects make that
            simple. Unapproved changes can hold up a sale.
          </p>

          <h2>Keeping up your home</h2>
          <p>
            The{" "}
            <a
              href={documentUrl("governing/declaration-of-covenants-2021.pdf")}
            >
              Declaration of Covenants
            </a>{" "}
            (Article VIII) asks every homeowner to:
          </p>
          <ul>
            <li>
              Keep the exterior in good repair: wash mold and mildew off siding,
              fix rotting or worn trim, doors and shutters, and keep your
              lamppost working and lit from dusk to dawn.
            </li>
            <li>
              Keep your lot neat: lawns, shrubs, curbs and cracks, and trim
              anything blocking the sidewalk.
            </li>
            <li>
              Park boats, trailers, trucks and other non-car vehicles behind the
              front of your home, or in the garage.
            </li>
            <li>Keep trash cans out of sight from the street, or screened.</li>
          </ul>
          <p>
            If something needs attention, you&apos;ll find an orange tag on your
            door. If it&apos;s still there a week later, the board sends a
            letter before any fines begin, and will work with you to sort it
            out.
          </p>
          <p>
            Questions? See the <Link href="/faq">FAQ</Link> or{" "}
            <Link href="/contact">contact the board</Link>.
          </p>
        </Prose>
      </div>
    </main>
  );
}
