export default function Signup() {
  return (
    <section className="mb-[45px] flex items-center justify-between gap-[30px] bg-[#eaf0f4] p-[30px] mobile:flex-col mobile:items-start mobile:gap-5 mobile:p-6 print:flex-row! print:items-center!">
      <div>
        <h2 className="mb-2 text-[26px]">Stay connected to your neighborhood.</h2>
        <p className="m-0 text-[14px] text-muted">
          Find the HOA&apos;s existing email signup page.
        </p>
      </div>
      <a
        className="inline-block rounded-[4px] bg-green px-5 py-[11px] text-[14px] font-semibold text-white no-underline hover:underline"
        href="https://www.springlakefarm.org/email-sign-up"
      >
        Email signup
      </a>
    </section>
  );
}
