import React from "react";
import { useParams } from "react-router-dom";
import { Box, Flex, Heading, Text, Icon } from "@chakra-ui/react";
import { FaReact, FaNodeJs, FaSearchengin, FaHashtag } from "react-icons/fa";
import { SiMongodb, SiExpress, SiChakraui } from "react-icons/si";
import { IoMegaphoneOutline } from "react-icons/io5";
import HeadingText from "./Heading";

const serviceDetails = {
  "web-development": {
    title: "Web Development",
    description: "Here are some technologies we use in Web Devlopment:",
    features: [
      {
        name: "React",
        description: "A JavaScript library for building UIs.",
        icon: FaReact,
      },
      {
        name: "Chakra UI",
        description:
          "A simple, modular, and accessible component library for React.",
        icon: SiChakraui,
      },
      {
        name: "Node.js",
        description:
          "A JavaScript runtime built on Chrome's V8 JavaScript engine.",
        icon: FaNodeJs,
      },
      {
        name: "MongoDB",
        description: "A NoSQL database for modern web applications.",
        icon: SiMongodb,
      },
      {
        name: "Express",
        description:
          "A minimal and flexible Node.js web application framework.",
        icon: SiExpress,
      },
    ],
  },
  "digital-marketing": {
    title: "Digital Marketing",
    description: "Features of our digital marketing services include:",
    features: [
      {
        name: "SEO",
        description: "Optimizing websites for search engines.",
        icon: FaSearchengin,
      },
      {
        name: "Content Marketing",
        description: "Creating valuable content to attract customers.",
        icon: IoMegaphoneOutline,
      },
      {
        name: "Social Media",
        description: "Building your presence on social platforms.",
        icon: FaHashtag,
      },
    ],
  },
};

const ServiceDetail = () => {
  const { serviceName } = useParams();

  const service = serviceDetails[serviceName];

  if (!service) {
    return <Text>No service found.</Text>;
  }

  return (
    <Box className="containerClass">
      <HeadingText
        mainHeading={service.title}
        subHeading={service.description}
        highlightWord={service.title.split(" ")[0]}
      />

      <Flex wrap="wrap" gap="20px">
        {service.features.map((feature, index) => (
          <Box
            key={index}
            border="1px solid"
            borderColor="silver"
            borderRadius="8px"
            padding="20px"
            width={{ base: "100%", md: "45%", lg: "30%" }}
            _hover={{
              boxShadow: "lg",
              color: "white",
              bg: "secondaryColor",
              transform: "scale(1)",
              transition: "0.3s",
            }}
          >
            <Icon as={feature.icon || AiOutlineCheck} boxSize={8} mb={4} />

            <Heading as="h3" fontSize="20px" mb="10px">
              {feature.name}
            </Heading>
            <Text>{feature.description}</Text>
          </Box>
        ))}
      </Flex>
    </Box>
  );
};

export default ServiceDetail;
