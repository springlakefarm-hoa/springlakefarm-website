import Link from "next/link";

export default function Signup() {
  return (
    <section
      aria-labelledby="signup-heading"
      className="mb-11.25 flex items-center justify-between gap-7.5 bg-[#eaf0f4] p-7.5 mobile:flex-col mobile:items-start mobile:gap-5 mobile:p-6 print:flex-row! print:items-center!"
    >
      <div>
        <h2 id="signup-heading" className="mb-2 text-[26px]">
          Stay connected to your neighborhood.
        </h2>
        <p className="m-0 text-[14px] text-muted">
          Get HOA news, meeting notices and reminders by email.
        </p>
      </div>
      <Link
        className="inline-block rounded-sm bg-green px-5 py-2.75 text-[14px] font-semibold text-white no-underline hover:underline"
        href="/email-sign-up"
      >
        Sign up for email
      </Link>
    </section>
  );
}
