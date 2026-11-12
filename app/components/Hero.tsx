import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-ink py-12 text-white mobile:py-[30px]">
      <div className="mx-auto grid max-w-[1160px] grid-cols-[1.3fr_1fr] items-center gap-[60px] px-8 mobile:grid-cols-1 mobile:gap-[25px] mobile:px-[22px] print:grid-cols-[1.3fr_1fr]!">
        <div>
          <div className="text-[12px] font-[650] tracking-[2px] text-[#b9d7cb] uppercase">
            Stafford County, Virginia
          </div>

          <h1>
            Close to everything.{" "}
            <span className="mb-5 block max-w-[500px] text-[#d0dee4]">
              A place to get away from it all.
            </span>
          </h1>

          <p className="max-w-[500px] text-[#d0dee4]">
            Your starting point for HOA information, neighborhood updates, and
            the resources you need.
          </p>

          <a
            className="inline-block rounded-[4px] bg-white px-5 py-[11px] text-[14px] font-semibold text-ink no-underline hover:underline"
            href="#resources"
          >
            Find resident resources
          </a>
        </div>

        <div>
          {/* Placeholder until the board supplies a high-resolution photo. */}
          <Image
            className="h-[240px] w-full rounded-[3px] object-cover mobile:h-[190px]"
            src="/slf-entrance.jpg"
            alt="Spring Lake Farm neighborhood entrance"
            width={329}
            height={226}
            sizes="(max-width: 760px) 100vw, 450px"
            loading="eager"
          />

          <div className="mt-[7px] text-[12px] text-[#b9cbd3]">
            Our neighborhood · Photograph from the existing HOA website
          </div>
        </div>
      </div>
    </section>
  );
}
