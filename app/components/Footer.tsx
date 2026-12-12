import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-line py-7.5 text-[13px] text-muted">
      <div className="mx-auto max-w-290 px-8 mobile:px-5.5">
        <div className="flex justify-between gap-7.5 mobile:flex-col mobile:items-start print:flex-row! print:items-center!">
          <div>
            <strong className="text-ink">Spring Lake Farm HOA</strong>
            <br />
            Spring Lake Drive · Stafford, Virginia
            <br />
            Mail: PO Box 368, Stafford, VA 22463
          </div>
          <nav aria-label="Footer" className="flex flex-col gap-1">
            <a href="mailto:board@springlakefarm.org">
              board@springlakefarm.org
            </a>
            <Link href="/resources">Resident resources</Link>
            <Link href="/community">About the community</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
