import { Box, Button, Heading, Text, VStack } from "@chakra-ui/react";
import { Global } from "@emotion/react";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import HeadingText from "../../components/Heading";
import PrimaryButton from "../../components/PrimaryButton";
import { Navigate, useNavigate } from "react-router-dom";

const CarouselItem = ({
  backgroundImage,
  mainHeading,
  subHeading,
  buttonText,
  highlightWord,
}) => {
  const navigate = useNavigate();

  return (
    <Box
      height={{ base: "75vh", lg: "90vh" }}
      backgroundImage={`url(${backgroundImage})`}
      backgroundSize="cover"
      backgroundPosition="center center"
      backgroundRepeat="no-repeat"
      display="flex"
      justifyContent="center"
      alignItems="center"
    >
      <Box className="containerClass">
        <Box color="white" borderRadius="md" width="48%" textAlign="justify">
          <VStack align="flex-start" gap={2}>
            <HeadingText
              mainHeading={mainHeading}
              subHeading={subHeading}
              highlightWord={highlightWord}
            />
            <PrimaryButton
              buttonText={"Get In Touch"}
              onClick={() => navigate("/contact")}
            />
          </VStack>
        </Box>
      </Box>
    </Box>
  );
};

const HomeCarousel = () => {
  const carouselitems = [
    {
      backgroundImage: "/carousel/carousel1.webp",
      mainHeading: "Web Development",
      subHeading:
        "At Pinnacle Codex, we specialize in building stunning, responsive websites. Our focus is on creating user-friendly experiences that are fast, secure, and scalable, ensuring your business stands out online.",
      buttonText: "Work With Us",
      highlightWord: "Web",
    },
    {
      backgroundImage: "/carousel/carousel2.webp",
      mainHeading: "Digital Marketing",
      subHeading:
        "Maximize your online presence with Pinnacle Codex's cutting-edge digital marketing strategies. From social media management to paid advertising, we target your ideal audience with precision.",
      buttonText: "Work With Us",
      highlightWord: "Marketing",
    },
    {
      backgroundImage: "/carousel/carousel3.webp",
      mainHeading: "Graphics Designing",
      subHeading:
        "Bring your ideas to life with Pinnacle Codex's creative design solutions. Whether it’s logos, branding, or marketing materials, we deliver visually impactful designs that make a statement.",
      buttonText: "Work With Us",
      highlightWord: "Graphics",
    },
    {
      backgroundImage: "/carousel/carousel4.webp",
      mainHeading: "Content Creation",
      subHeading:
        "Captivate your audience with engaging content created by Pinnacle Codex. From blogs to videos, we craft content that tells your brand's story and boosts your online presence.",
      buttonText: "Work With Us",
      highlightWord: "Creation",
    },
  ];

  return (
    <Box position="relative" width="100%" overflow="hidden">
      <Global
        styles={`
          .swiper-button-next, .swiper-button-prev {
            color: #191919; 
            border: 2px solid #191919; 
            padding: 10px;
            width: 40px; 
            height: 40px;  
          }
          .swiper-button-next:hover, .swiper-button-prev:hover{
          border: #ac6f2c;
          background-color: #ac6f2c;
          }
          .swiper-button-next::after, .swiper-button-prev::after {
            font-size: 20px; 
          }
          .swiper-pagination-bullet-active {
            background-color: #ac6f2c;
          }
        `}
      />
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={0}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000000 }}
      >
        {carouselitems.map((item, index) => (
          <SwiperSlide key={index}>
            <CarouselItem {...item} />
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>
  );
};

export default HomeCarousel;
