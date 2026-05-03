import React from "react";
import BottomSliderSection from "../home/BottomSlider/BottomSliderSection";
import Services from "../home/EventsSection/Services";

import MainSliderSection from "../home/MainSliderSection/MainSliderSection";
import WelcomeSection from "../home/Welcome&Calender/WelcomeSection";
import OurCources from "../home/OurCources";
import EventEngagement from "../home/EventEngagement";
import ClientEngagement from "../home/client engagement/ClientEngagement";

const Home = () => {
  return (
    <>
   
      <MainSliderSection />
	  <WelcomeSection />
	  <Services />
       <OurCources />

<EventEngagement />
<ClientEngagement />    

 <BottomSliderSection />  


    </>
  );
};
export default Home;
