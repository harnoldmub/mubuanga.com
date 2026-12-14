import Hero from "@/components/home/Hero";
import HomeAbout from "@/components/home/HomeAbout";
import HomeExpertises from "@/components/home/HomeExpertises";
import SelectedWork from "@/components/home/SelectedWork";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <HomeExpertises />
      <HomeAbout />
    </>
  );
}
