import { panel } from "./styles";
/** Shown when Supabase can't be reached, so residents still have a way forward. */
export default function LoadError({ what }: { what: string }) {
  return (
    <p role="alert" className={panel}>
      {what} couldn&apos;t be loaded right now. Please try again in a few
      minutes, or email{" "}
      <a href="mailto:board@springlakefarm.org">board@springlakefarm.org</a> for
      a copy.
    </p>
  );
}
