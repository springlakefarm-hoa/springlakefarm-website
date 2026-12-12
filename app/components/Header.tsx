import Image from "next/image";

const links = [
  { href: "#resources", label: "Resident resources" },
  { href: "#news", label: "HOA news" },
  { href: "https://www.springlakefarm.org/about", label: "Our board" },
  {
    href: "mailto:board@springlakefarm.org",
    label: "Contact",
    mobileLabel: "Contact the board",
  },
];

export default function Header() {
  return (
    <>
      {/* <div className="bg-[#eaf0f3] px-5 py-2 text-center text-[13px] text-[#435b69]">
        DESIGN PROPOSAL · Existing HOA content, reorganized for residents · Not
        the official website
      </div> */}

      <header className="mx-auto max-w-[1160px] px-8 mobile:px-[22px]">
        <div className="flex flex-col items-center justify-between gap-[22px] pt-6 pb-0 mobile:gap-0 mobile:py-[18px] print:gap-[22px]! print:pt-6! print:pb-0!">
          <a
            className="flex max-w-full shrink-0 flex-col items-center gap-[6px] text-center no-underline hover:underline"
            href="#"
          >
            <Image
              className="block h-auto w-[280px] max-w-full mobile:w-[240px]"
              src="/spring-lake-original-logo.png"
              alt="Spring Lake Farm swans and reeds logo"
              width={682}
              height={176}
            />

            <span>
              <strong className="block font-serif text-[24px] leading-[normal] font-normal mobile:text-[23px]">
                Spring Lake Farm
              </strong>
              <small className="text-[11px] tracking-[2px] uppercase mobile:text-[10px]">
                Homeowners Association
              </small>
            </span>
          </a>

          <nav
            aria-label="Main navigation"
            className="flex w-full justify-center gap-3 border-t border-line py-2 text-[14px] font-semibold mobile:hidden print:flex!"
          >
            {links.map(({ href, label }) => (
              <a
                key={href}
                className="rounded-[4px] px-5 py-2.5 no-underline hover:bg-[#f0f5f3]"
                href={href}
              >
                {label}
              </a>
            ))}
          </nav>
        </div>

        <details className="group mb-4 hidden mobile:block print:hidden!">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between rounded-[4px] bg-ink px-4 py-2.5 font-[650] text-white after:text-[24px] after:leading-none after:content-['+'] group-open:after:content-['−'] [&::-webkit-details-marker]:hidden">
            Menu <span className="sr-only">— site navigation</span>
          </summary>

          <nav
            aria-label="Mobile navigation"
            className="flex flex-col border-b border-line py-2 text-[14px] font-semibold"
          >
            {links.map(({ href, label, mobileLabel }) => (
              <a
                key={href}
                className="block min-h-12 px-4 py-3 no-underline hover:bg-[#f0f5f3] hover:underline"
                href={href}
              >
                {mobileLabel ?? label}
              </a>
            ))}
          </nav>
        </details>
      </header>
    </>
  );
}
