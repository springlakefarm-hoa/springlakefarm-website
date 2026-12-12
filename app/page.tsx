import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import News from "./components/News";
import QuickTasks from "./components/QuickTasks";
import Resources from "./components/Resources";
import Signup from "./components/Signup";

export default function Home() {
  return (
    <>
      <Hero />

      <main className="mx-auto max-w-290 px-8 mobile:px-5.5">
        <QuickTasks />

        <div className="grid grid-cols-[1.5fr_1fr] gap-18 py-11.5 mobile:grid-cols-1 mobile:gap-7.5 mobile:py-8.5 print:grid-cols-[1.5fr_1fr]!">
          <News />
          <Resources />
        </div>

        <Signup />
      </main>
    </>
  );
}
