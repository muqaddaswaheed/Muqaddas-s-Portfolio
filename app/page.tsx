import Hero from "@/components/sections/Hero";
import TechStack from "@/components/sections/TechStack";
import Stats from "@/components/sections/Stats";
import CareerSnapshot from "@/components/sections/CareerSnapshot";
import Opportunities from "@/components/sections/Opportunities";

export default function Home() {
  return (
    <>
      <Hero />
      <TechStack />
      <CareerSnapshot />
      <Stats />
      <Opportunities />
    </>
  );
}
