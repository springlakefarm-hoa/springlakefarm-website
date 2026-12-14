import GoodToKnow from "./components/GoodToKnow";
import Hero from "./components/Hero";
import News from "./components/News";
import QuickTasks from "./components/QuickTasks";
import Signup from "./components/Signup";

export const revalidated = 300;

export default function Home() {
  return (
    <main id="main">
      <Hero />

      <div className="mx-auto max-w-290 px-8 mobile:px-5.5">
        <QuickTasks />

        <div className="grid grid-cols-[1.5fr_1fr] gap-18 py-11.5 mobile:grid-cols-1 mobile:gap-7.5 mobile:py-8.5 print:grid-cols-[1.5fr_1fr]!">
          <News />
          <GoodToKnow />
        </div>

        <Signup />
      </div>
    </main>
  );
}
