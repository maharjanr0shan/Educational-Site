import React from "react";
import {
  Box,
  Divider,
  Flex,
  Image,
  useBreakpointValue,
} from "@chakra-ui/react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

const CompaniesCarousel = () => {
  const companies = [
    "/logo/logo1.png",
    "/logo/logo2.png",
    "/logo/logo3.png",
    "/logo/logo4.png",
    "/logo/logo3.png",
    "/logo/logo5.png",
    "/logo/logo4.png",
    "/logo/logo1.png",
    "/logo/logo5.png",
    "/logo/logo2.png",
    "/logo/logo3.png",
    "/logo/logo1.png",
    "/logo/logo2.png",
    "/logo/logo1.png",
  ];

  const slidesPerView = useBreakpointValue({ base: 2, md: 6 });

  return (
    <>
      <Divider />
      <Flex
        position="relative"
        width="100%"
        height="150px"
        overflow="hidden"
        justifyContent="center"
        alignItems="center"
        background="white"
        backdropFilter="blur(10px)"
      >
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={20}
          slidesPerView={slidesPerView}
          autoplay={{ delay: 2000 }}
          loop={true}
        >
          {companies.map((logo, index) => (
            <SwiperSlide key={index}>
              <Box
                padding="10px"
                borderRadius="md"
                display="flex"
                justifyContent="center"
                alignItems="center"
                height="100%"
                overflow="hidden"
              >
                <Image
                  src={logo}
                  alt={`Company Logo ${index + 1}`}
                  objectFit="contain"
                  maxH="100px"
                  maxW="100%"
                  filter="grayscale(100%) brightness(0.9)" // Apply grayscale and slightly adjust brightness
                  _hover={{
                    filter: "grayscale(0%)", // Remove grayscale on hover
                  }}
                />
              </Box>
            </SwiperSlide>
          ))}
        </Swiper>
      </Flex>
      <Divider />
    </>
  );
};

export default CompaniesCarousel;
