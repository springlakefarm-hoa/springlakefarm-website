import type { Metadata } from "next";
import PageHeader from "../components/PageHeader";
import SignupForm from "./SignupForm";
import { sideHeading, withSidePanel } from "../components/styles";

export const metadata: Metadata = {
  title: "Email updates",
  description:
    "Get Spring Lake Farm HOA news, meeting notices and reminders by email.",
};

export default function EmailSignupPage() {
  return (
    <main id="main">
      <PageHeader
        eyebrow="Stay connected"
        title="Get HOA updates by email"
        intro="News, meeting notices and reminders, a few times a year. No spam, and you can unsubscribe anytime."
      />

      <div className={withSidePanel}>
        <div>
          <SignupForm />
        </div>

        <aside aria-labelledby="what-heading" className="text-[14px]">
          <h2 id="what-heading" className={sideHeading}>
            What you&apos;ll get
          </h2>
          <ul className="mb-4 pl-5 [&_li]:mb-1.5">
            <li>Annual meeting notices and proxy reminders</li>
            <li>Assessment due-date reminders</li>
            <li>The HOA newsletter</li>
            <li>Neighborhood alerts and events</li>
          </ul>
          <p className="mb-0 text-muted">
            Your email is only used by the HOA for these updates and is never
            shared.
          </p>
        </aside>
      </div>
    </main>
  );
}
