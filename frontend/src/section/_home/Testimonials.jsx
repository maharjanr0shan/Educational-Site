import { Box, Text, VStack, HStack, Avatar, Flex } from "@chakra-ui/react";
import { Global } from "@emotion/react";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import HeadingText from "../../components/Heading";

const TestimonialItem = ({ name, company, text, avatar }) => {
  return (
    <Box
      bg="white"
      p={5}
      textAlign="left"
      width="100%"
      height="200px"
      overflowY="auto"
      border="1px solid"
      borderColor="gray.300"
      transition="border-top 0.3s"
      _hover={{
        borderTop: "2px",
        borderTopColor: "copper",
      }}
    >
      <VStack align="flex-start" spacing={4}>
        <HStack spacing={3}>
          <Avatar src={avatar} name={name} size="md" />
          <Box>
            <Text fontWeight="bold">{name}</Text>
            <Text fontSize="sm" color="gray.500">
              {company}
            </Text>
          </Box>
        </HStack>
        <Text color="gray.700">{text}</Text>
      </VStack>
    </Box>
  );
};

const TestimonialsCarousel = () => {
  const testimonials = [
    {
      name: "John Doe",
      company: "Tech Corp",
      text: "At vero eos et accusamus et iusto praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident.",
      avatar: "https://via.placeholder.com/100?text=John",
    },
    {
      name: "Jane Smith",
      company: "Web Solutions",
      text: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.",
      avatar: "https://via.placeholder.com/100?text=Jane",
    },
    {
      name: "Mike Johnson",
      company: "Design Studio",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      avatar: "https://via.placeholder.com/100?text=Mike",
    },
    {
      name: "Emily Davis",
      company: "Creative Agency",
      text: "Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae.",
      avatar: "https://via.placeholder.com/100?text=Emily",
    },
    {
      name: "Chris Lee",
      company: "InnovateX",
      text: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.",
      avatar: "https://via.placeholder.com/100?text=Chris",
    },
  ];

  return (
    <Box position="relative" className="containerClass" overflow="hidden">
      <Global
        styles={`
              .testimonials-swiper-button-prev, .testimonials-swiper-button-next {
              border: none;
                position: static;
              }
            `}
      />
      <Flex
        alignItems="center"
        justifyContent="space-between"
        mb={4}
        spacing={4}
        direction={{ base: "column", md: "row" }}
      >
        <HeadingText
          mainHeading={"Testimonials"}
          subHeading={"What our client says about us"}
          highlightWord={"Testimonials"}
        />
        <HStack direction={{ base: "row", md: "row" }}>
          <Box className="swiper-button-prev testimonials-swiper-button-prev" />
          <Box className="swiper-button-next testimonials-swiper-button-next" />
        </HStack>
      </Flex>
      <Swiper
        className="testimonials-swiper"
        modules={[Pagination, Autoplay, Navigation]}
        spaceBetween={30}
        slidesPerView={2}
        autoplay={{ delay: 5000 }}
        loop={true}
        navigation={{
          prevEl: ".testimonials-swiper-button-prev",
          nextEl: ".testimonials-swiper-button-next",
        }}
        breakpoints={{
          320: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
        }}
      >
        {testimonials.map((testimonial, index) => (
          <SwiperSlide key={index}>
            <TestimonialItem {...testimonial} />
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>
  );
};

export default TestimonialsCarousel;
