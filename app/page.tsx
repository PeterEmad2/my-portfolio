import Approach from "@/components/Approach";
import Clients from "@/components/Clients";
import Experience from "@/components/Experince";
import Footer from "@/components/Footer";
import GithubGraph from "@/components/GithubCalender";
import Grid from "@/components/Grid";
import Hero from "@/components/Hero";
import { Navigation } from "@/components/Navbar";
import ResentProjects from "@/components/ResentProjects";
import SideVelocityText from "@/components/SideVelocityText";
import SnowfallEffect from "@/components/SnowfallEffect";

export default function Home() {
  return (
    <main className="relative bg-black-100 flex-center flex-col max-w-screen overflow-x-clip">
      <SnowfallEffect />
      <SideVelocityText />
      <Hero />
      <GithubGraph />
      <Grid />
      <ResentProjects />
      <Clients />
      <Experience />
      <Approach />
      <Footer />
      <Navigation variant="home" />
    </main>
  );
}
