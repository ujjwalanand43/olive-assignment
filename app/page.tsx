import Image from "next/image";
import Header from "./components/Header";
import Hero from "./components/Hero";
import PhoneMockup from "./components/PhoneMocup";
import HowItWorks from "./components/PhoneMocup";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <HowItWorks/>
      </main>
    </>
  );
}
