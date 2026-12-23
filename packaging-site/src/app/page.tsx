import Hero from "@/components/Hero";
import ClientMarquee from "@/components/ClientMarquee";
import Stats from "@/components/Stats";
import StoryVideo from "@/components/StoryVideo";
import Process from "@/components/Process";
import Industries from "@/components/Industries";
import Enquiry from "@/components/Enquiry";

export default function Home() {
  return (
    <>
      <Hero />
      <ClientMarquee />
      <Stats />
      <StoryVideo />
      <Process />
      <Industries />
      <Enquiry />
    </>
  );
}
