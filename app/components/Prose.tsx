export default function Prose({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-180 [&_h2]:mt-10 [&_h2]:mb-3 [&_h2:first-child]:mt-0 [&_li]:mb-2 [&_ol]:mb-5 [&_ol]:pl-6 [&_ul]:mb-5 [&_ul]:pl-6">
      {children}
    </div>
  );
}
