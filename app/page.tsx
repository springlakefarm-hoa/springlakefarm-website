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
      <Header />
      <Hero />

      <main className="mx-auto max-w-[1160px] px-8 mobile:px-[22px]">
        <QuickTasks />

        <div className="grid grid-cols-[1.5fr_1fr] gap-[72px] py-[46px] mobile:grid-cols-1 mobile:gap-[30px] mobile:py-[34px] print:grid-cols-[1.5fr_1fr]!">
          <News />
          <Resources />
        </div>

        <Signup />
      </main>

      <Footer />
    </>
  );
}
