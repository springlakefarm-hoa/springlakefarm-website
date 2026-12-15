import Image from "next/image";
import Link from "next/link";
import Contours from "./Contours";
import { eyebrowClass } from "./styles";

/**
 * One time-sensitive notice the board wants every visitor to see, such as the
 * annual meeting date. Set to null when there's nothing to announce and the
 * button disappears. (Later this moves into the admin section.)
 */
const notice: { label: string; href: string } | null = null;

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink py-12 text-white mobile:py-7.5">
      <Contours className="text-on-ink-accent opacity-20" />
      {/* relative keeps the content above the contour lines. */}
      <div className="relative mx-auto grid max-w-290 grid-cols-[1.3fr_1fr] items-center gap-15 px-8 mobile:grid-cols-1 mobile:gap-6.25 mobile:px-5.5 print:grid-cols-[1.3fr_1fr]!">
        {/* Text, then the photo, ease in once on load (skipped with reduced motion). */}
        <div className="motion-safe:animate-rise">
          <div className={eyebrowClass}>Stafford County, Virginia</div>

          <h1>
            Close to everything.{" "}
            <span className="mb-5 block max-w-125 text-on-ink">
              A place to get away from it all.
            </span>
          </h1>

          <p className="max-w-125 text-on-ink">
            Your starting point for HOA information, neighborhood updates, and
            the resources you need.
          </p>

          {notice && (
            <Link
              className="inline-block rounded-sm bg-white px-5 py-2.75 text-[14px] font-semibold text-ink no-underline hover:underline"
              href={notice.href}
            >
              {notice.label}
            </Link>
          )}
        </div>

        <div className="motion-safe:animate-rise motion-safe:[animation-delay:150ms]">
          {/* Placeholder until the board supplies a high-resolution photo. */}
          <Image
            className="h-60 w-full rounded-[3px] object-cover mobile:h-47.5"
            src="/slf-entrance.jpg"
            alt="Spring Lake Farm neighborhood entrance"
            width={329}
            height={226}
            sizes="(max-width: 760px) 100vw, 450px"
            loading="eager"
          />

          <div className="mt-1.75 text-[12px] text-[#b9cbd3]">
            Our neighborhood
          </div>
        </div>
      </div>
    </section>
  );
}
