const items = [
  {
    tag: "Newsletter archive · 2025",
    title: "Fall neighborhood newsletter",
    text: "Catch up on the community's published newsletter.",
    href: "https://www.springlakefarm.org/hoa-newsletters",
    link: "Read HOA newsletters",
  },
  {
    tag: "Meeting records · 2024",
    title: "Annual meeting minutes",
    text: "Find the annual meeting record published on the HOA website.",
    href: "https://www.springlakefarm.org/about",
    link: "View meeting records",
  },
  {
    tag: "Resident guide",
    title: "Thinking about a home project?",
    text: "Start with the architectural review information and exterior modification request form.",
    href: "https://www.springlakefarm.org/architectural-control-committee",
    link: "Explore architectural review",
  },
];

export default function News() {
  return (
    <section id="news">
      <h2>From the HOA</h2>
      {items.map(({ tag, title, text, href, link }) => (
        <article key={title} className="border-t border-line py-[18px]">
          <div className="text-[12px] tracking-[1px] text-green uppercase">
            {tag}
          </div>
          <h3>{title}</h3>
          <p className="mb-2.5 text-[14px] text-muted">{text}</p>
          <a className="text-[14px] font-[650]" href={href}>
            {link}
          </a>
        </article>
      ))}
    </section>
  );
}
