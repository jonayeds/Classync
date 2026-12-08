import HeroSection from "@/components/home/HeroSection"
import HomeSections from "@/components/home/HomeSections"

const HomePage = () => {
  return (
    <>
      <div className="container mx-auto">
        <HeroSection />
      </div>
      <HomeSections />
    </>
  )
}

export default HomePage