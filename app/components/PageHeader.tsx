import { container, eyebrowClass } from "./styles";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  intro?: string;
};

export default function PageHeader({ eyebrow, title, intro }: PageHeaderProps) {
  return (
    <section className="bg-ink py-10 text-white mobile:py-7">
      <div className={container}>
        <div className={eyebrowClass}>{eyebrow}</div>
        <h1 className="mb-3">{title}</h1>
        {intro && <p className="max-w-155 text-on-ink">{intro}</p>}
      </div>
    </section>
  );
}
