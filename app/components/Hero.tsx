import Image from "next/image";
import Link from "next/link";

/**
 * One time-sensitive notice the board wants every visitor to see, such as the
 * annual meeting date. Set to null when there's nothing to announce and the
 * button disappears. (Later this moves into the admin section.)
 */
const notice: { label: string; href: string } | null = null;

export default function Hero() {
  return (
    <section className="bg-ink py-12 text-white mobile:py-7.5">
      <div className="mx-auto grid max-w-290 grid-cols-[1.3fr_1fr] items-center gap-15 px-8 mobile:grid-cols-1 mobile:gap-6.25 mobile:px-5.5 print:grid-cols-[1.3fr_1fr]!">
        <div>
          <div className="text-[12px] font-[650] tracking-[2px] text-[#b9d7cb] uppercase">
            Stafford County, Virginia
          </div>

          <h1>
            Close to everything.{" "}
            <span className="mb-5 block max-w-125 text-[#d0dee4]">
              A place to get away from it all.
            </span>
          </h1>

          <p className="max-w-125 text-[#d0dee4]">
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

        <div>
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
