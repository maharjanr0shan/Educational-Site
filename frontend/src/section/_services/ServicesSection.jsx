import React from "react";
import {
  FaPhoneAlt,
  FaBullhorn,
  FaPaintBrush,
  FaSearch,
  FaMobileAlt,
  FaJava,
  FaPython,
} from "react-icons/fa";
import { MdDevices } from "react-icons/md";
import { DiDjango } from "react-icons/di";
import { Box, Flex, Heading, Text } from "@chakra-ui/react";
import HeadingText from "../../components/Heading";
import PrimaryButton from "../../components/PrimaryButton";
import { useNavigate } from "react-router-dom";

const services = [
  { icon: MdDevices, title: "Web Development" },
  { icon: FaBullhorn, title: "Digital Marketing" },
  {
    icon: FaPaintBrush,
    title: "Graphics Designing",
  },
  { icon: FaSearch, title: "SEO" },
  { icon: FaMobileAlt, title: "App Development" },
  { icon: FaJava, title: "Java" },
  { icon: FaPython, title: "Python" },
  { icon: DiDjango, title: "Django" },
];

const ServiceCard = ({ icon: Icon, title }) => {
  const navigate = useNavigate();

  const handleCardClick = () => {
    if (title) {
      navigate(`/services/${title.toLowerCase().replace(/\s/g, "-")}`);
    }
  };

  return (
    <Flex
      width={{ base: "100%", md: "50%", lg: "300px" }}
      height="300px"
      p="30px"
      border="1px"
      borderColor="gray.300"
      transition="0.5s"
      _hover={{
        bg: "secondaryColor",
        color: "white",
        transform: "scale(1.05)",
      }}
      alignItems="center"
      justifyContent="center"
      direction="column"
      onClick={handleCardClick}
      cursor="pointer"
    >
      <Icon fontSize="50px" />
      <Heading as="h3">{title}</Heading>
    </Flex>
  );
};

const ServicesSection = () => {
  const navigate = useNavigate();

  return (
    <Box>
      <Box
        backgroundImage="url('/service-bg.jpg')"
        backgroundSize="cover"
        backgroundPosition="center"
        backgroundRepeat="no-repeat"
        height={{ base: "auto", lg: "90vh" }}
        py="10"
      >
        <Box className="containerClass" height="100%">
          <Flex
            height="100%"
            direction="column"
            justifyContent="center"
            textAlign="justify"
            width="48%"
            py={5}
          >
            <HeadingText
              mainHeading="Our Services"
              subHeading="Capitalize on low hanging fruit to identify a ballpark value-added activity to beta test. Override the digital divide with additional base clickthroughs."
              highlightWord="Services"
            />
            <PrimaryButton
              buttonText="Get in touch"
              onClick={() => navigate("/contact")}
            />

            <Flex
              direction={{ base: "column", lg: "row" }}
              gap={{ base: "10px", md: "20px", lg: "30px" }}
              mt="20px"
            >
              <Flex
                gap={{ base: "10px", md: "15px" }}
                direction="row"
                alignItems="center"
              >
                <Box p="12px" bg="secondaryColor" color="white" width="auto">
                  <FaPhoneAlt />
                </Box>
                <Text fontSize={{ base: "14px", md: "16px" }}>
                  Box though <br /> call now
                </Text>
              </Flex>

              <Box
                fontSize={{ base: "16px", md: "20px", lg: "25px" }}
                fontWeight="bold"
              >
                +977 9848178060
              </Box>
            </Flex>
          </Flex>
        </Box>
      </Box>
      <Box className="containerClass" py="40px">
        <Flex justifyContent="center">
          <HeadingText
            mainHeading="Best Solutions For Your Business"
            highlightWord="Best Solutions"
          />
        </Flex>
        <Flex
          width="100%"
          justifyContent="center"
          alignItems="center"
          flexWrap="wrap"
          gap={{ base: "20px", lg: 0 }}
        >
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              icon={service.icon}
              title={service.title}
              para={service.para}
            />
          ))}
        </Flex>
      </Box>
    </Box>
  );
};

export default ServicesSection;
