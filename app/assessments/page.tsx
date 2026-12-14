import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "../components/PageHeader";
import Prose from "../components/Prose";

export const metadata: Metadata = {
  title: "Assessments",
  description:
    "Spring Lake Farm HOA annual assessment: $220 a year, due July 31. How to pay, late fees and what your dues cover.",
};

const PAYMENT_URL = "https://webvault.bbt.com/as/paymentservices/start.aspx";

export default function AssessmentsPage() {
  return (
    <main id="main">
      <PageHeader
        eyebrow="Resident resources"
        title="Annual assessment"
        intro="$220 a year, due July 31. Kept low because the board and its committees are all volunteers."
      />

      <div className="mx-auto max-w-290 px-8 py-11.5 mobile:px-5.5 mobile:py-8.5">
        <Prose>
          <h2>Pay online</h2>
          <p>
            Assessments are collected through Truist (formerly BB&amp;T). You
            can make a one-time payment or set up automatic payments each year.
          </p>
          <p>
            <a
              href={PAYMENT_URL}
              target="_blank"
              className="inline-block rounded-sm bg-green px-5 py-2.75 text-[14px] font-semibold text-white no-underline hover:underline"
            >
              Pay your assessment on Truist
            </a>
          </p>

          <p className="text-[14px] text-muted">
            You&apos;ll leave this site for Truist&apos;s secure payment page.
            Use the account details printed on your bill.
          </p>

          <h2>Key dates</h2>

          <dl className="m-0 border-t border-line">
            {[
              ["Amount", "$220 for the year"],
              ["Assessment year", "July 1 to June 30"],
              ["Bill mailed", "June, by Truist"],
              ["Due date", "July 31"],
              ["Late fee", "10% if paid after July 31"],
            ].map(([term, detail]) => (
              <div
                key={term}
                className="grid grid-cols-[180px_1fr] border-b border-line py-3 mobile:grid-cols-1"
              >
                <dt className="font-semibold">{term}</dt>
                <dd className="m-0">{detail}</dd>
              </div>
            ))}
          </dl>

          <h2>If you&apos;re behind</h2>
          <p>
            Please pay as soon as you can, or{" "}
            <Link href="/contact">contact the board</Link> to talk it through.
            The board is made up of volunteers and doesn&apos;t have time to
            chase overdue accounts, so it applies fines and fees, and accounts
            more than a year overdue are sent to the HOA&apos;s attorney for
            collection.
          </p>
          <p>
            Once an account goes to the attorney, legal fees and court costs are
            added. These are much larger than the annual bill, and the HOA
            can&apos;t remove them afterward.
          </p>

          <h2>What your dues pay for</h2>
          <ul>
            <li>
              Electricity, insurance and grounds maintenance for the common
              areas
            </li>
            <li>The newsletter, postage and office supplies</li>
            <li>Social events</li>
            <li>
              Improvements such as lake access, the playground and the gazebo
            </li>
          </ul>
        </Prose>
      </div>
    </main>
  );
}
