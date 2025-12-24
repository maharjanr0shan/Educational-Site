import React from "react";
import { Box, Flex, Text, Image, Heading } from "@chakra-ui/react";
import HeadingText from "../../components/Heading";

const AboutUs = ({ Number, Heading, text }) => (
  <Flex
    justifyContent="center"
    alignItems="center"
    textAlign="center"
    p="20px"
    border="1px"
    borderColor="silver"
    borderRadius="10px"
    py="40px"
    flexDirection={{ base: "column", lg: "row" }}
  >
    <Box>
      <Flex justifyContent="center" alignItems="center" py="10px">
        <Text
          fontWeight="bold"
          fontSize={{ base: "50px", lg: "25px" }}
          bg="secondaryColor"
          height="auto"
          borderRadius="50%"
          width={{ base: "100px", lg: "60px" }}
          p="10px"
        >
          {Number}
        </Text>
      </Flex>
    </Box>
    <Box>
      <Text fontWeight="bold" py="10px">
        {Heading}
      </Text>
      <Text>{text}</Text>
    </Box>
  </Flex>
);

const LowerAboutUs = () => {
  return (
    <Box bg="primaryColor">
      <Box className="containerClass" height="auto" color="white" py={10}>
        <Flex
          width="100%"
          height="auto"
          flexDirection={{ base: "column", lg: "row" }}
          justifyContent="space-between"
          alignItems="center"
          color="white"
        >
          <HeadingText
            mainHeading="Empowering Businesses with Digital Excellence"
            highlightWord="Digital Excellence"
          />
          <Heading as="h1" lineHeight="1.2"></Heading>
        </Flex>

        <Flex
          pt={10}
          width="100%"
          justifyContent="center"
          flexDirection={{ base: "column", lg: "row" }}
          gap="40px"
          alignItems="center"
        >
          <Box width={{ base: "100%", lg: "50%" }}>
            <Flex
              flexDirection="column"
              width="100%"
              gap={{ base: "40px", lg: "20px" }}
              alignItems="center"
              justifyContent="center"
            >
              <AboutUs
                Number="01"
                Heading="Assess Requirements Precisely"
                text="We take the time to fully understand your business needs, ensuring that the technology we implement is the perfect fit for your goals."
              />

              <AboutUs
                Number="02"
                Heading="Develop Custom Solutions"
                text="Our team develops tailor-made software and digital solutions that align with your specific targets and elevate your business operations."
              />

              <AboutUs
                Number="03"
                Heading="Implement and Support"
                text="From seamless integration to ongoing support, we ensure your systems are always optimized for maximum performance."
              />
            </Flex>
          </Box>

          <Box
            width={{ base: "100%", lg: "50%" }}
            display={{ base: "none", lg: "block" }}
          >
            <Flex flexDirection="column" width="100%" gap="30px">
              <Box width="100%">
                <Image
                  src="/src/assets/About us/stdium.jpg"
                  alt="Stadium"
                  w="100%"
                  h="280px"
                  borderRadius="10px"
                />
              </Box>
              <Box width="100%">
                <Flex
                  flexDirection="row"
                  height={{ base: "200px", md: "250px" }}
                >
                  <Box
                    bg="secondaryColor"
                    width="30%"
                    borderTopLeftRadius="10px"
                    borderEndStartRadius="10px"
                    p="10px"
                    textAlign="center"
                  >
                    <Text
                      fontSize={{ base: "40px", md: "70px" }}
                      fontWeight="bold"
                      pb="20px"
                    >
                      20+
                    </Text>
                    <Text
                      fontSize={{ base: "12px", md: "20px" }}
                      fontWeight="bold"
                    >
                      years of <br /> Experience
                    </Text>
                  </Box>
                  <Flex
                    justifyContent="center"
                    bg="gray"
                    width="70%"
                    height="100%"
                    borderTopRightRadius="10px"
                    borderEndEndRadius="10px"
                  >
                    <Image
                      src="/src/assets/About us/poster.png"
                      alt="Poster"
                      w={{ base: "100%", md: "90%", lg: "80%" }}
                      h="auto"
                    />
                  </Flex>
                </Flex>
              </Box>
            </Flex>
          </Box>
        </Flex>
      </Box>
    </Box>
  );
};

export default LowerAboutUs;
