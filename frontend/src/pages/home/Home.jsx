import React from "react";
import HomeCarousel from "../../section/_home/Carousel";
import { Box } from "@chakra-ui/react";
import Cta_1 from "../../components/Cta_1";
import TestimonialsCarousel from "../../section/_home/Testimonials";
import CompaniesCarousel from "../../section/_home/Companies";
import MapsIframe from "../../components/MapsIframe";
import PortfolioCards from "../../section/_portfolio/PortfolioCards";

const Home = () => {
  return (
    <>
      <Box>
        <HomeCarousel />
        <Cta_1 />
        <PortfolioCards />
        <TestimonialsCarousel />
        <CompaniesCarousel />
        <MapsIframe />
      </Box>
    </>
  );
};

export default Home;
