import Contours from "./Contours";
import { container, eyebrowClass } from "./styles";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  intro?: string;
};

export default function PageHeader({ eyebrow, title, intro }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-ink py-10 text-white mobile:py-7">
      <Contours className="text-on-ink-accent opacity-20" />
      {/* relative keeps the text above the contour lines. */}
      <div className={`relative ${container}`}>
        <div className={eyebrowClass}>{eyebrow}</div>
        <h1 className="mb-3">{title}</h1>
        {intro && <p className="max-w-155 text-on-ink">{intro}</p>}
      </div>
    </section>
  );
}
