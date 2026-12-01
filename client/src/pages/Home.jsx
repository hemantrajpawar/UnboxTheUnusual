import Hero from "@/components/home/Hero";
import Intro from "@/components/home/Intro";
import Featured from "@/components/home/Featured";
import Categories from "@/components/home/Categories";
import WhyUs from "@/components/home/WhyUs";
import PromoCta from "@/components/PromoCta";


export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <Featured />
      <Categories />
      <WhyUs />
      <PromoCta />
    </>
  );
}