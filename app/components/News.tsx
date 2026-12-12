import Link from "next/link";

const items = [
  {
    tag: "Newsletter · Fall 2025",
    title: "Fall neighborhood newsletter",
    text: "Catch up on the latest news from around the neighborhood.",
    href: "/news",
    link: "Read HOA newsletters",
  },
  {
    tag: "Meeting records · 2024",
    title: "Annual meeting minutes",
    text: "Read the record of the most recent annual meeting.",
    href: "/news",
    link: "View meeting records",
  },
  {
    tag: "Resident guide",
    title: "Thinking about a home project?",
    text: "Start with the architectural review guidelines and the exterior modification request.",
    href: "/architectural-control-committee",
    link: "Explore architectural review",
  },
];

export default function News() {
  return (
    <section aria-labelledby="news-heading">
      <h2 id="news-heading">From the HOA</h2>
      {items.map(({ tag, title, text, href, link }) => (
        <article key={title} className="border-t border-line py-4.5">
          <div className="text-[12px] tracking-[1px] text-green uppercase">
            {tag}
          </div>
          <h3>{title}</h3>
          <p className="mb-2.5 text-[14px] text-muted">{text}</p>
          <Link className="text-[14px] font-[650]" href={href}>
            {link}
            <span className="sr-only">: {title}</span>
          </Link>
        </article>
      ))}
      <Link className="mt-2 inline-block text-[14px] font-[650]" href="/news">
        All HOA news
      </Link>
    </section>
  );
}
