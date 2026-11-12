export default function Footer() {
  return (
    <footer className="border-t border-line py-[30px] text-[13px] text-muted">
      <div className="mx-auto max-w-[1160px] px-8 mobile:px-[22px]">
        <div className="flex justify-between gap-[30px] mobile:flex-col mobile:items-start print:flex-row! print:items-center!">
          <div>
            <strong className="text-ink">Spring Lake Farm HOA</strong>
            <br />
            Spring Lake Drive · Stafford, Virginia
          </div>
          <div>
            <a href="https://www.springlakefarm.org/">
              Visit the current website
            </a>
            <br />
            Homepage redesign concept · October 2026
          </div>
        </div>
        <details className="mt-[25px] border-t border-line pt-5">
          <summary className="cursor-pointer font-semibold">
            About this proposal
          </summary>
          <p className="mt-[15px] max-w-[840px]">
            This concept demonstrates a clearer homepage and responsive layout.
            Links lead to the HOA&apos;s existing pages; this is not a completed
            site migration. A full redesign would retain neighborhood maps,
            local links, neighborhood watch, business listings, governing
            documents, and other existing content in a simpler navigation
            structure. Before launch, the board should confirm current
            documents, officer details, contact information, assessment
            information, the payment destination, and email signup
            functionality. The existing small entrance photograph should be
            replaced with a high-resolution community photo.
          </p>
        </details>
      </div>
    </footer>
  );
}
