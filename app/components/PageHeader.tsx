type PageHeaderProps = {
  eyebrow: string;
  title: string;
  intro?: string;
};

export default function PageHeader({ eyebrow, title, intro }: PageHeaderProps) {
  return (
    <section className="bg-ink py-10 text-white mobile:py-7">
      <div className="mx-auto max-w-290 px-8 mobile:px-5.5">
        <div className="text-[12px] font-[650] tracking-[2px] text-[#b9d7cb] uppercase">
          {eyebrow}
        </div>
        <h1 className="mb-3">{title}</h1>
        {intro && <p className="max-w-155 text-[#d0dee4]">{intro}</p>}
      </div>
    </section>
  );
}
