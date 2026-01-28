
import Navbar from "../components/navbar-inf/navbar";

import HomeHeroSection from "@/components/homeherosection";
import AboutUs from "@/components/aboutus";
import OurServices from "@/components/ourservices";
import AboutText from "@/components/abouttext";
import Ourproducts from "@/components/ourproducts";
import OurWork from "@/components/ourwork";
import OurClient from "@/components/ourclient";
import Footer from "@/components/footer";

import TextGradientAbout from "@/components/textgradientabout";


export default function Home() {
  return (
   
      <div>      
      <Navbar />
      <HomeHeroSection />
      {/* <AboutUs /> */}
      {/* <AboutText /> */}
   {/* <TextGradientAbout />
      <OurServices />
      <Ourproducts />
      <OurWork /> */}
      {/* <OurClient /> */}

      {/* <Ourproducts /> */}
      <Footer />
    
   
     </div>

   
  );
}
