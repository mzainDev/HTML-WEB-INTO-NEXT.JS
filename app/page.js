import Image from "next/image";
import styles from "./page.module.css";
import Services from "./components/Services";
import TestimonialSection from "./components/TestimonialSection";
import VideoSection from "./components/VideoSection";
import OurPrograms from "./components/OurPrograms";
// import Hero from "./components/Hero";

export default function Home() {
  return (
    <>
      <div>
        {/* <Hero/> */}
        <Services />
        <TestimonialSection />
        <VideoSection />
        <OurPrograms />
      </div>
    </>
  );
}
