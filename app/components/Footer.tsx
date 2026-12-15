import Link from "next/link";
import { FaFacebook } from "react-icons/fa6";
import { container } from "./styles";

export default function Footer() {
  return (
    <footer className="border-t border-line py-7.5 text-[13px] text-muted">
      <div className={container}>
        <div className="flex justify-between gap-7.5 mobile:flex-col mobile:items-start print:flex-row! print:items-center!">
          <div>
            <strong className="text-ink">Spring Lake Farm HOA</strong>
            <br />
            Spring Lake Drive · Stafford, Virginia
            <br />
            Mail: PO Box 368, Stafford, VA 22463
          </div>
          <nav aria-label="Footer" className="flex flex-col gap-1">
            <a
              className="no-underline hover:underline"
              href="mailto:board@springlakefarm.org"
            >
              board@springlakefarm.org
            </a>
            <Link className="no-underline hover:underline" href="/resources">
              Resident resources
            </Link>
            <Link className="no-underline hover:underline" href="/community">
              About the community
            </Link>
            <a
              href="https://www.facebook.com/SpringLakeFarmHOA"
              rel="noopener"
              target="_blank"
              className="inline-flex items-center gap-2 no-underline hover:underline"
            >
              <FaFacebook
                aria-hidden="true"
                className="-my-0.5 size-6 shrink-0"
              />
              Follow us on Facebook
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
