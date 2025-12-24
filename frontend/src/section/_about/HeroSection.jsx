import { Box, Flex, Image, Text } from "@chakra-ui/react";
import React from "react";
import HeadingText from "../../components/Heading";

const HeroSection = () => {
  return (
    <Box>
      <Box
        backgroundImage="url('/carousel/services.webp')"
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
              mainHeading="About Us"
              subHeading="Learn More About Us and our Journey"
              highlightWord="About"
            />
            <Text lineHeight="1.8" mb="20px">
              Pinnacle Codex is a leading provider of web and digital solutions,
              serving clients worldwide. With over a decade of experience, we’ve
              helped businesses across various industries build their online
              presence, develop innovative digital strategies, and create
              compelling content. Our passion for excellence drives us to
              deliver results that elevate brands to new heights. From web
              development to app creation, we are your trusted partner in the
              digital age.
            </Text>

            <Text as="i" mb="5px">
              {"[name of ceo]"}
            </Text>
            <Text fontWeight="bold" fontFamily="Times New Roman">
              CEO
            </Text>
          </Flex>
        </Box>
      </Box>
    </Box>
  );
};

export default HeroSection;
