import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "../components/PageHeader";
import { pageBody } from "../components/styles";

export const metadata: Metadata = {
  title: "Local businesses",
  description: "Services offered by Spring Lake Farm residents.",
};

const businesses = [
  {
    name: "Mark of Excellence Home Improvement",
    category: "Home improvement",
    text: "Kitchen and bath remodeling, replacement windows and basement refinishing.",
    phone: "540-720-5281",
    email: "sfarewell@verizon.net",
  },
  {
    name: "Susan Petters",
    category: "Piano lessons",
    text: "Piano teacher.",
    phone: "540-288-0191",
    email: "pettersmail@yahoo.com",
  },
  {
    name: "Stephens Concrete Tech",
    category: "Concrete",
    text: "Stamping, resurfacing and overlays for patios, driveways, sidewalks and garage floors. Tear-out and replacement.",
    phone: "540-295-2173",
    email: "stevethagen@comcast.net",
  },
  {
    name: "Natco Terminal Support",
    category: "Computer repair and IT",
    text: "Computer repair, data recovery and IT services for home and office.",
    phone: "571-642-2801",
    email: "service@natcoit.com",
    website: "https://www.natcoit.com",
  },
  {
    name: "Dent Terminator",
    category: "Auto body",
    text: "Paintless dent repair.",
    phone: "703-966-9194",
    email: "dentjag@aol.com",
  },
  {
    name: "Marine Property Management",
    category: "Real estate",
    text: "Full-service real estate company specializing in property management.",
    phone: "540-657-5527",
    email: "mpm.laura@gmail.com",
  },
  {
    name: "Occasionally Yours Photography",
    category: "Photography",
    text: "On-location lifestyle portraits, landscapes, still life and close-ups.",
    phone: "760-987-1988",
    email: "schliesman4@msn.com",
  },
];

const telHref = (phone: string) => `tel:+1${phone.replace(/\D/g, "")}`;

export default function LocalBusinessesPage() {
  return (
    <main id="main">
      <PageHeader
        eyebrow="Resident resources"
        title="Local businesses"
        intro="Services offered by your Spring Lake Farm neighbors."
      />

      <div className={pageBody}>
        <ul className="m-0 grid list-none grid-cols-2 gap-x-12 border-t border-line p-0 mobile:grid-cols-1">
          {businesses.map(({ name, category, text, phone, email, website }) => (
            <li key={name} className="border-b border-line py-5">
              <div className="text-[12px] tracking-[1px] text-green uppercase">
                {category}
              </div>
              <h2 className="mt-1 mb-1.5 font-sans text-[18px] font-semibold">
                {name}
              </h2>
              <p className="mb-2 text-[14px] text-muted">{text}</p>
              <p className="m-0 flex flex-wrap gap-x-5 gap-y-1 text-[14px]">
                <a href={telHref(phone)}>
                  {phone}
                  <span className="sr-only">, call {name}</span>
                </a>
                <a href={`mailto:${email}`}>
                  Email<span className="sr-only"> {name}</span>
                </a>
                {website && (
                  <a href={website}>
                    Website<span className="sr-only"> for {name}</span>
                  </a>
                )}
              </p>
            </li>
          ))}
        </ul>

        <p className="mt-8 max-w-180 text-[14px] text-muted">
          Listings are provided by residents as a neighborly courtesy. The HOA
          doesn&apos;t endorse or vouch for any business. Run a business in
          Spring Lake Farm and want to be listed, or need a listing updated?{" "}
          <Link href="/contact">Contact the board</Link>.
        </p>
      </div>
    </main>
  );
}
